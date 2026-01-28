<script setup>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import { ref } from 'vue';

const name = ref('');
const email = ref('');
const subject = ref('');
const message = ref('');
const loading = ref(false);
const showSuccess = ref(false);

const submitForm = () => {
  loading.value = true;
  // Simulate API call
  setTimeout(() => {
    console.log('Form submitted:', {
      name: name.value,
      email: email.value,
      subject: subject.value,
      message: message.value
    });
    loading.value = false;
    showSuccess.value = true;
    
    // Reset form
    name.value = '';
    email.value = '';
    subject.value = '';
    message.value = '';
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      showSuccess.value = false;
    }, 5000);
  }, 1000);
};
</script>

<template>
  <div class="flex flex-col min-h-screen bg-gray-50 font-sans">
    <Header />

    <main class="flex-grow">
      <!-- Hero Section -->
      <div class="bg-indigo-600 py-16 sm:py-24">
        <div class="container mx-auto px-6 text-center">
          <h1 class="text-4xl font-extrabold text-white sm:text-5xl tracking-tight">
            Get in touch
          </h1>
          <p class="mt-4 text-xl text-indigo-100 max-w-2xl mx-auto">
            Have a question or just want to say hi? We'd love to hear from you.
          </p>
        </div>
      </div>

      <!-- Content Section -->
      <div class="-mt-16 pb-20 px-6 sm:px-10 lg:px-16 container mx-auto max-w-7xl">
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-5">
          
          <!-- Contact Info Sidebar -->
          <div class="bg-gray-900 text-white p-10 lg:col-span-2 flex flex-col justify-between">
            <div>
              <h3 class="text-2xl font-bold mb-6">Contact Information</h3>
              <p class="text-gray-400 mb-8">
                Fill up the form and our Team will get back to you within 24 hours.
              </p>
              
              <div class="space-y-6">
                <!-- Phone -->
                <div class="flex items-start">
                  <div class="flex-shrink-0">
                    <svg class="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div class="ml-4 text-base text-gray-300">
                    <p>+1 (555) 123-4567</p>
                    <p class="mt-1">+1 (555) 987-6543</p>
                  </div>
                </div>

                <!-- Email -->
                <div class="flex items-start">
                  <div class="flex-shrink-0">
                    <svg class="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div class="ml-4 text-base text-gray-300">
                    <p>support@example.com</p>
                    <p class="mt-1">sales@example.com</p>
                  </div>
                </div>

                <!-- Address -->
                <div class="flex items-start">
                  <div class="flex-shrink-0">
                    <svg class="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div class="ml-4 text-base text-gray-300">
                    <p>123 Commerce St, Suite 100</p>
                    <p class="mt-1">New York, NY 10012</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Social Links (Optional) -->
            <div class="mt-10 lg:mt-0">
               <div class="flex space-x-6">
                 <a href="#" class="text-gray-400 hover:text-white transition">
                   <span class="sr-only">Facebook</span>
                   <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                     <path fill-rule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clip-rule="evenodd" />
                   </svg>
                 </a>
                 <a href="#" class="text-gray-400 hover:text-white transition">
                   <span class="sr-only">Twitter</span>
                   <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                     <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                   </svg>
                 </a>
                 <a href="#" class="text-gray-400 hover:text-white transition">
                   <span class="sr-only">GitHub</span>
                   <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                     <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" />
                   </svg>
                 </a>
               </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="p-10 lg:col-span-3">
             <form @submit.prevent="submitForm" class="space-y-6">
                <!-- Name -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label for="name" class="block text-sm font-medium text-gray-700">Full Name</label>
                    <input type="text" id="name" v-model="name" required
                      class="mt-1 block w-full px-4 py-3 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-gray-50 border"
                      placeholder="John Doe"
                    >
                  </div>
                   <div>
                    <label for="email" class="block text-sm font-medium text-gray-700">Email Address</label>
                    <input type="email" id="email" v-model="email" required
                      class="mt-1 block w-full px-4 py-3 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-gray-50 border"
                      placeholder="john@example.com"
                    >
                  </div>
                </div>

                <!-- Subject -->
                 <div>
                    <label for="subject" class="block text-sm font-medium text-gray-700">Subject</label>
                    <input type="text" id="subject" v-model="subject" required
                      class="mt-1 block w-full px-4 py-3 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-gray-50 border"
                      placeholder="How can we help you?"
                    >
                  </div>

                <!-- Message -->
                <div>
                  <label for="message" class="block text-sm font-medium text-gray-700">Message</label>
                  <textarea id="message" rows="5" v-model="message" required
                    class="mt-1 block w-full px-4 py-3 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-gray-50 border"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <!-- Success Message -->
                <div v-if="showSuccess" class="p-4 rounded-md bg-green-50 text-green-700 border border-green-200 animate-fade-in">
                    Thank you! Your message has been sent successfully. We'll be in touch soon.
                </div>

                <!-- Submit Button -->
                <div class="text-right">
                  <button type="submit" :disabled="loading"
                    class="inline-flex justify-center py-3 px-8 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:scale-105"
                    :class="{ 'opacity-70 cursor-not-allowed': loading }"
                  >
                    <span v-if="loading">Sending...</span>
                    <span v-else>Send Message</span>
                  </button>
                </div>
             </form>
          </div>
          
        </div>
      </div>
    </main>
    
    <Footer />
  </div>
</template>

<style scoped>
/* Simple fade animation for success message */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
    animation: fadeIn 0.5s ease-out forwards;
}
</style>
