<?php

use App\Http\Controllers\Admin\BannerController as AdminBannerController;
use App\Http\Controllers\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\ExpenseController as AdminExpenseController;
use App\Http\Controllers\Admin\InstagramPostController as AdminInstagramPostController;
use App\Http\Controllers\Admin\InvoiceController as AdminInvoiceController;
use App\Http\Controllers\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Admin\SettingController as AdminSettingController;
use App\Http\Controllers\Admin\TestimonialController as AdminTestimonialController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PaypalController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StripeController;
use Illuminate\Support\Facades\Route;

Route::get('/sitemap.xml', [\App\Http\Controllers\SitemapController::class, 'index'])->name('sitemap');

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/shop', [ProductController::class, 'index'])->name('shop');
Route::get('/shop/{category}', [ProductController::class, 'index'])->name('shop.category');
Route::get('/product/{product:slug}', [ProductController::class, 'show'])->name('product.show');
Route::get('/collections', [ProductController::class, 'index'])->name('collections');
Route::get('/new-arrivals', [ProductController::class, 'index'])->name('new-arrivals');
Route::get('/sale', [ProductController::class, 'index'])->name('sale');

Route::inertia('/contact', 'Contact')->name('contact');
Route::inertia('/terms', 'Terms')->name('terms');
Route::inertia('/privacy', 'Privacy')->name('privacy');

// Cart, checkout, and payment work for guests too (identified by a cart_token cookie).
Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::post('/cart', [CartController::class, 'store'])->name('cart.store');
Route::patch('/cart/{cartItem}', [CartController::class, 'update'])->name('cart.update');
Route::delete('/cart/{cartItem}', [CartController::class, 'destroy'])->name('cart.destroy');
Route::get('/api/cart/count', [CartController::class, 'count'])->name('cart.count');
Route::get('/api/cart/items', [CartController::class, 'items'])->name('cart.items');

Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout.index');
Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');

Route::post('/pay/stripe', [StripeController::class, 'checkout'])->name('stripe.checkout');
Route::get('/pay/stripe/success', [StripeController::class, 'success'])->name('payment.success');

Route::post('/pay/paypal', [PaypalController::class, 'checkout'])->name('paypal.checkout');
Route::get('/pay/paypal/success', [PaypalController::class, 'success'])->name('paypal.success');

Route::get('/pay/cancel', [StripeController::class, 'cancel'])->name('payment.cancel');

Route::get('/orders/{order}/confirmation/{token}', [OrderController::class, 'guestShow'])->name('orders.guest-show');

Route::middleware('auth')->group(function () {
    Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/{order}', [OrderController::class, 'show'])->name('orders.show');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminDashboardController::class, 'index'])->name('dashboard');

    Route::get('/products', [AdminProductController::class, 'index'])->name('products.index');
    Route::get('/products/create', [AdminProductController::class, 'create'])->name('products.create');
    Route::post('/products/upload-image', [AdminProductController::class, 'uploadImage'])->name('products.upload-image');
    Route::post('/products', [AdminProductController::class, 'store'])->name('products.store');
    Route::get('/products/{product}/edit', [AdminProductController::class, 'edit'])->name('products.edit');
    Route::put('/products/{product}', [AdminProductController::class, 'update'])->name('products.update');
    Route::delete('/products/{product}', [AdminProductController::class, 'destroy'])->name('products.destroy');

    Route::get('/orders', [AdminOrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/{order}', [AdminOrderController::class, 'show'])->name('orders.show');
    Route::patch('/orders/{order}', [AdminOrderController::class, 'update'])->name('orders.update');

    Route::get('/users', [AdminUserController::class, 'index'])->name('users.index');
    Route::patch('/users/{user}/toggle-admin', [AdminUserController::class, 'toggleAdmin'])->name('users.toggle-admin');

    Route::get('/categories', [AdminCategoryController::class, 'index'])->name('categories.index');
    Route::post('/categories/upload-image', [AdminCategoryController::class, 'uploadImage'])->name('categories.upload-image');
    Route::post('/categories', [AdminCategoryController::class, 'store'])->name('categories.store');
    Route::put('/categories/{category}', [AdminCategoryController::class, 'update'])->name('categories.update');
    Route::delete('/categories/{category}', [AdminCategoryController::class, 'destroy'])->name('categories.destroy');

    Route::get('/settings', [AdminSettingController::class, 'edit'])->name('settings.edit');
    Route::patch('/settings', [AdminSettingController::class, 'update'])->name('settings.update');

    Route::get('/invoices', [AdminInvoiceController::class, 'index'])->name('invoices.index');
    Route::get('/invoices/{order}', [AdminInvoiceController::class, 'show'])->name('invoices.show');
    Route::get('/invoices/{order}/download', [AdminInvoiceController::class, 'download'])->name('invoices.download');

    Route::get('/expenses', [AdminExpenseController::class, 'index'])->name('expenses.index');
    Route::get('/expenses/download', [AdminExpenseController::class, 'download'])->name('expenses.download');
    Route::get('/expenses/create', [AdminExpenseController::class, 'create'])->name('expenses.create');
    Route::post('/expenses/upload-image', [AdminExpenseController::class, 'uploadImage'])->name('expenses.upload-image');
    Route::post('/expenses', [AdminExpenseController::class, 'store'])->name('expenses.store');
    Route::get('/expenses/{expense}/edit', [AdminExpenseController::class, 'edit'])->name('expenses.edit');
    Route::put('/expenses/{expense}', [AdminExpenseController::class, 'update'])->name('expenses.update');
    Route::delete('/expenses/{expense}', [AdminExpenseController::class, 'destroy'])->name('expenses.destroy');

    Route::get('/banners', [AdminBannerController::class, 'index'])->name('banners.index');
    Route::get('/banners/create', [AdminBannerController::class, 'create'])->name('banners.create');
    Route::post('/banners/upload-image', [AdminBannerController::class, 'uploadImage'])->name('banners.upload-image');
    Route::post('/banners', [AdminBannerController::class, 'store'])->name('banners.store');
    Route::get('/banners/{banner}/edit', [AdminBannerController::class, 'edit'])->name('banners.edit');
    Route::put('/banners/{banner}', [AdminBannerController::class, 'update'])->name('banners.update');
    Route::delete('/banners/{banner}', [AdminBannerController::class, 'destroy'])->name('banners.destroy');

    Route::get('/testimonials', [AdminTestimonialController::class, 'index'])->name('testimonials.index');
    Route::get('/testimonials/create', [AdminTestimonialController::class, 'create'])->name('testimonials.create');
    Route::post('/testimonials/upload-image', [AdminTestimonialController::class, 'uploadImage'])->name('testimonials.upload-image');
    Route::post('/testimonials', [AdminTestimonialController::class, 'store'])->name('testimonials.store');
    Route::get('/testimonials/{testimonial}/edit', [AdminTestimonialController::class, 'edit'])->name('testimonials.edit');
    Route::put('/testimonials/{testimonial}', [AdminTestimonialController::class, 'update'])->name('testimonials.update');
    Route::delete('/testimonials/{testimonial}', [AdminTestimonialController::class, 'destroy'])->name('testimonials.destroy');

    Route::get('/instagram-posts', [AdminInstagramPostController::class, 'index'])->name('instagram-posts.index');
    Route::get('/instagram-posts/create', [AdminInstagramPostController::class, 'create'])->name('instagram-posts.create');
    Route::post('/instagram-posts/upload-image', [AdminInstagramPostController::class, 'uploadImage'])->name('instagram-posts.upload-image');
    Route::post('/instagram-posts', [AdminInstagramPostController::class, 'store'])->name('instagram-posts.store');
    Route::get('/instagram-posts/{instagramPost}/edit', [AdminInstagramPostController::class, 'edit'])->name('instagram-posts.edit');
    Route::put('/instagram-posts/{instagramPost}', [AdminInstagramPostController::class, 'update'])->name('instagram-posts.update');
    Route::delete('/instagram-posts/{instagramPost}', [AdminInstagramPostController::class, 'destroy'])->name('instagram-posts.destroy');
});

require __DIR__.'/auth.php';
