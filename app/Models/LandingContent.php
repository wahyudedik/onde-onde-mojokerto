<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LandingContent extends Model
{
    use HasFactory;

    protected $fillable = [
        'hero_title',
        'hero_subtitle',
        'hero_image',
        'about_title',
        'about_description',
        'about_image',
        'contact_address',
        'contact_phone',
        'contact_email',
        'opening_hours',
        'map_url',
        'gofood_url',
    ];

    /**
     * Get the singleton instance of landing content.
     * Creates one if it doesn't exist.
     */
    public static function getInstance(): self
    {
        $instance = self::first();
        
        if (!$instance) {
            $instance = self::create([
                'hero_title' => 'Onde-Onde Panas Khas Mojokerto',
                'hero_subtitle' => 'Rasakan kelezatan onde-onde panas yang menggugah selera',
                'hero_image' => 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1920&h=1080&fit=crop&q=80',
                'about_title' => 'Tentang Kami',
                'about_description' => 'Kami menghadirkan onde-onde panas khas Mojokerto dengan cita rasa autentik yang telah diwariskan turun temurun.',
                'about_image' => 'https://images.unsplash.com/photo-1556910103-2c0d0c0b4f8e?w=800&h=600&fit=crop&q=80',
                'contact_address' => 'RT.02/RW.01, Kemantren, Kec. Gedeg, Kabupaten Mojokerto, Jawa Timur 61351',
                'contact_phone' => '085607275718',
                'opening_hours' => "Senin: 07.00 - 16.00 WIB\nSelasa: 07.00 - 16.00 WIB\nRabu: 07.00 - 17.00 WIB\nKamis: 07.00 - 16.00 WIB\nJumat: 07.00 - 16.00 WIB\nSabtu: 07.00 - 16.00 WIB\nMinggu: 07.00 - 16.00 WIB",
                'gofood_url' => 'https://gofood.co.id/mojokerto/restaurant/onde-onde-panas-derums-kemantren-gedeg-81574775-8cdb-4725-a07a-0cdeda36f3b8?as=gmaps',
            ]);
        }
        
        return $instance;
    }
}
