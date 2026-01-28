<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\AuthController;

// Public authentication routes with rate limiting
// middleware('throttle:5,1')
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::apiResource('products', ProductController::class);


//Route::middleware('guest:sanctum')->group(function () {

 Route::post('/cart/add', [CartController::class, 'store']);
 Route::get('/cart', [CartController::class, 'getCartItems']);
 Route::delete('/cart/remove/{productId}', [CartController::class, 'remove']);

//});

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::apiResource('categories', CategoryController::class);
    
});








