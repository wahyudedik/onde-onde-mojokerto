<?php

namespace App\Http\Controllers;

use App\Models\MenuItem;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function index(): Response
    {
        $sitemap = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        $sitemap .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";

        // Homepage
        $sitemap .= $this->urlElement(url('/'), now(), '1.0', 'daily');

        // Menu items (if you want to add individual pages for each menu item)
        // $menuItems = MenuItem::where('is_active', true)->get();
        // foreach ($menuItems as $item) {
        //     $sitemap .= $this->urlElement(
        //         url("/menu/{$item->id}"),
        //         $item->updated_at,
        //         '0.8',
        //         'weekly'
        //     );
        // }

        $sitemap .= '</urlset>';

        return response($sitemap, 200)
            ->header('Content-Type', 'application/xml');
    }

    private function urlElement(string $url, $lastmod, string $priority, string $changefreq): string
    {
        $lastmodFormatted = $lastmod instanceof \DateTimeInterface
            ? $lastmod->format('Y-m-d')
            : now()->format('Y-m-d');

        return "  <url>\n" .
               "    <loc>{$url}</loc>\n" .
               "    <lastmod>{$lastmodFormatted}</lastmod>\n" .
               "    <priority>{$priority}</priority>\n" .
               "    <changefreq>{$changefreq}</changefreq>\n" .
               "  </url>\n";
    }
}

