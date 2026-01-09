<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\LandingContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class LandingContentController extends Controller
{
    /**
     * Show the form for editing the landing content.
     */
    public function edit()
    {
        $landingContent = LandingContent::getInstance();

        return Inertia::render('admin/LandingContent/Edit', [
            'landingContent' => $landingContent,
        ]);
    }

    /**
     * Update the landing content in storage.
     */
    public function update(Request $request)
    {
        $landingContent = LandingContent::getInstance();

        $validated = $request->validate([
            'hero_title' => 'nullable|string|max:255',
            'hero_subtitle' => 'nullable|string',
            'hero_image' => 'nullable|image|max:2048',
            'about_title' => 'nullable|string|max:255',
            'about_description' => 'nullable|string',
            'about_image' => 'nullable|image|max:2048',
            'contact_address' => 'nullable|string',
            'contact_phone' => 'nullable|string|max:255',
            'contact_email' => 'nullable|email|max:255',
            'opening_hours' => 'nullable|string|max:255',
            'map_url' => 'nullable|url',
            'gofood_url' => 'nullable|url',
        ]);

        // Handle hero image upload
        if ($request->hasFile('hero_image')) {
            if ($landingContent->hero_image) {
                Storage::disk('public')->delete($landingContent->hero_image);
            }
            $validated['hero_image'] = $request->file('hero_image')->store('landing-content', 'public');
        }

        // Handle about image upload
        if ($request->hasFile('about_image')) {
            if ($landingContent->about_image) {
                Storage::disk('public')->delete($landingContent->about_image);
            }
            $validated['about_image'] = $request->file('about_image')->store('landing-content', 'public');
        }

        $landingContent->update($validated);

        return redirect()->route('admin.landing-content.edit')
            ->with('success', 'Landing content updated successfully.');
    }
}
