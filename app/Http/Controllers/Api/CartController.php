<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use App\Models\Cart;

use App\Models\Product;
use App\Models\CartItem;

use function PHPUnit\Framework\isEmpty;

class CartController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
        /*if (Auth::check()) {
            return Cart::with('items.product')
                ->where('user_id', Auth::id())
                ->first();
        }

        return session()->get('cart', []);*/
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $user = Auth::guard('sanctum')->user();
        log::info('User...'.$user); 
        
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity'   => 'required|integer|min:1'
        ]);

        log::info('Validation passed...'.$request->product_id.' Qty...'.$request->quantity);

        if ($user) {
            return $this->addToDatabaseCart($request);
        } else {
            return $this->addToSessionCart($request);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function addToDatabaseCart($request)
    {
        log::info('Adding to database cart...');

        $user = Auth::guard('sanctum')->user();
       
        $userId = $user->id;
        
        $cart = Cart::firstOrCreate(
            ['user_id' => $userId],
            []
        );

        $cartItem = $cart->items()->where('product_id', $request->product_id)->first();
        if ($cartItem) {
            $cartItem->quantity += $request->quantity;
            $cartItem->save();
        } else {
            $cart->items()->create([
                'product_id' => $request->product_id,
                'quantity'   => $request->quantity
            ]);
        } 

        return response()->json([
            'message' => 'Product added to cart',
            'type' => 'database',
            'cart' => $cart->load('items.product')
        ]);

    }

    public function getCartItems()
    {
        $user = Auth::guard('sanctum')->user();
        $userId = $user->id;

        $cart = Cart::with('items.product')->where('user_id', $userId)->first();

        if (!$cart) {
            return response()->json([
                'items' => [],
                'total_qty' => 0,
                'total_price' => 0
            ]);
        }

        $items = $cart->items->map(function ($item) {
            return [
                'product_id' => $item->product->id,
                'name'       => $item->product->name,
                'price'      => $item->product->price,
                'quantity'   => $item->quantity,
                'subtotal'   => $item->product->price * $item->quantity,
                'image'      => $item->product->image
            ];
        });

        return response()->json([
            'data' => $items,
            'cartcount' => $items->count(),
            'total_qty' => $items->sum('quantity'),
            'total_price' => $items->sum('subtotal')
        ]);
    }

    public function remove($productId)
    {
        $user = Auth::guard('sanctum')->user();
        $userId = $user->id;

        $cart = Cart::where('user_id', $userId)->first();

        if ($cart) {
            $cartItem = $cart->items()->where('product_id', $productId)->first();
            if ($cartItem) {
                $cartItem->delete();
            }
        }

        return response()->json([
            'message' => 'Product removed from cart'
        ]);
    }

    

    public function addToSessionCart($request)
    {
        
        log::info('Adding to session cart...');

        //$user = Auth::guard('sanctum')->user();

        //$sessionId =  $request->header('Authorization');

        //log::info('Adding to session cart...'.$user);
        
        $cart = Cart::firstOrCreate(
                [ 
                  'session_id' => 'koUCykwP8Cgi6GGXQv6'
                ],
            []
        );

        $cartItem = $cart->items()->where('product_id', $request->product_id)->first();
        if ($cartItem) {
            $cartItem->quantity += $request->quantity;
            $cartItem->save();
        } else {
            $cart->items()->create([
                'product_id' => $request->product_id,
                'quantity'   => $request->quantity
            ]);
        } 

        return response()->json([
            'message' => 'Product added to cart',
            'type' => 'database',
            'cart' => $cart->load('items.product')
        ]);

    }


    public function getSessionCartCount()
    {

        $cart = session()->get('cart', []);

        if (empty($cart)) {

                return response()->json([
                    'items' => [],
                    'total_qty' => 0,
                    'total_price' => 0
                ]);

        }

        $productIds = collect($cart)->pluck('product_id');

        $products = Product::whereIn('id', $productIds)->get();

        $items = $products->map(function ($product) use ($cart) {

                $qty = $cart[$product->id]['quantity'];

                return [
                    'product_id' => $product->id,
                    'name'       => $product->name,
                    'price'      => $product->price,
                    'quantity'   => $qty,
                    'subtotal'   => $product->price * $qty,
                    'image'      => $product->image
                ];

       });


        return response()->json([
            'items' => $items,
            'total_qty' => $items->sum('quantity'),
            'total_price' => $items->sum('subtotal')
        ]);


        
    }

    

}
