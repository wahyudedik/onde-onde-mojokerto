<?php

use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\LandingContentController;
use App\Http\Controllers\Admin\MenuItemController;
use App\Http\Controllers\LandingController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', [LandingController::class, 'index'])->name('home');
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $user = auth()->user();
        
        // If user is admin, redirect to admin dashboard
        if ($user && $user->role === 'admin') {
            return redirect()->route('admin.dashboard');
        }
        
        return Inertia::render('dashboard');
    })->name('dashboard');
});

Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
    
    // Menu Items CRUD
    Route::resource('menu-items', MenuItemController::class);
    
    // Testimonials CRUD
    Route::resource('testimonials', \App\Http\Controllers\Admin\TestimonialController::class);
    
    // Landing Content (singleton)
    Route::get('/landing-content', [LandingContentController::class, 'edit'])->name('landing-content.edit');
    Route::put('/landing-content', [LandingContentController::class, 'update'])->name('landing-content.update');
});

require __DIR__.'/settings.php';
