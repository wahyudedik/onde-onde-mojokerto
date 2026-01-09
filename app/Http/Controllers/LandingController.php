<?php

namespace App\Http\Controllers;

use App\Models\LandingContent;
use App\Models\MenuItem;
use App\Models\Testimonial;
use Inertia\Inertia;

class LandingController extends Controller
{
    public function index()
    {
        $menuItems = MenuItem::active()->ordered()->get();
        $landingContent = LandingContent::getInstance();
        $testimonials = Testimonial::active()->ordered()->limit(6)->get();

        return Inertia::render('welcome', [
            'menuItems' => $menuItems,
            'landingContent' => $landingContent,
            'testimonials' => $testimonials,
        ]);
    }
}
