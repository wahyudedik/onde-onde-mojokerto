<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MenuItem;
use App\Models\Testimonial;
use App\Models\User;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function dashboard()
    {
        $stats = [
            'totalMenuItems' => MenuItem::count(),
            'activeMenuItems' => MenuItem::active()->count(),
            'totalTestimonials' => Testimonial::count(),
            'activeTestimonials' => Testimonial::active()->count(),
            'totalUsers' => User::count(),
            'totalAdmins' => User::admin()->count(),
        ];

        // Analytics data
        $analytics = [
            'averageRating' => Testimonial::active()->avg('rating') ?? 0,
            'totalRating' => Testimonial::active()->sum('rating'),
            'menuItemsByCategory' => MenuItem::selectRaw('category, COUNT(*) as count')
                ->groupBy('category')
                ->get()
                ->map(fn($item) => ['category' => $item->category, 'count' => $item->count]),
            'testimonialsByRating' => Testimonial::selectRaw('rating, COUNT(*) as count')
                ->where('is_active', true)
                ->groupBy('rating')
                ->orderBy('rating', 'desc')
                ->get()
                ->map(fn($item) => ['rating' => $item->rating, 'count' => $item->count]),
            'recentMenuItems' => MenuItem::latest()->take(5)->get(['id', 'name', 'category', 'is_active', 'created_at']),
            'recentTestimonials' => Testimonial::latest()->take(5)->get(['id', 'name', 'rating', 'is_active', 'created_at']),
            'menuItemsCreatedThisMonth' => MenuItem::whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->count(),
            'testimonialsCreatedThisMonth' => Testimonial::whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->count(),
            'menuItemsCreatedLastMonth' => MenuItem::whereMonth('created_at', now()->subMonth()->month)
                ->whereYear('created_at', now()->subMonth()->year)
                ->count(),
            'testimonialsCreatedLastMonth' => Testimonial::whereMonth('created_at', now()->subMonth()->month)
                ->whereYear('created_at', now()->subMonth()->year)
                ->count(),
        ];

        return Inertia::render('admin/Dashboard', [
            'stats' => $stats,
            'analytics' => $analytics,
        ]);
    }
}
