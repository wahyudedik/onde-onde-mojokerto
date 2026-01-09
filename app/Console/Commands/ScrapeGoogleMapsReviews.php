<?php

namespace App\Console\Commands;

use App\Models\Testimonial;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class ScrapeGoogleMapsReviews extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'reviews:scrape {url?} {--import= : Path to JSON/CSV file to import}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Import Google Maps reviews. Use --import to import from JSON/CSV file, or add manually via admin panel.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $url = $this->argument('url') ?? 'https://maps.app.goo.gl/dmyTtsq4JUpbXd7BA';
        
        if ($importPath = $this->option('import')) {
            return $this->importFromFile($importPath);
        }
        
        $this->info('Google Maps Reviews Import');
        $this->info('URL: ' . $url);
        $this->newLine();
        
        $this->warn('Direct scraping of Google Maps requires:');
        $this->line('1. Google Places API with API key (recommended)');
        $this->line('2. Browser automation (Puppeteer, Selenium)');
        $this->line('3. Manual input through admin panel');
        $this->newLine();
        
        $this->info('Recommended approach:');
        $this->line('1. Use Chrome extension "Instant Data Scraper" to export reviews to CSV/JSON');
        $this->line('2. Run: php artisan reviews:scrape --import=path/to/reviews.json');
        $this->line('3. Or add reviews manually at: /admin/testimonials/create');
        $this->newLine();
        
        $this->info('JSON format example:');
        $this->line(json_encode([
            [
                'name' => 'Nama Pelanggan',
                'review' => 'Ulasan pelanggan...',
                'rating' => 5,
                'source' => 'google_maps',
                'source_url' => $url,
            ]
        ], JSON_PRETTY_PRINT));
        
        return Command::SUCCESS;
    }

    /**
     * Import reviews from JSON or CSV file
     */
    protected function importFromFile(string $filePath)
    {
        if (!file_exists($filePath)) {
            $this->error("File not found: {$filePath}");
            return Command::FAILURE;
        }

        $extension = pathinfo($filePath, PATHINFO_EXTENSION);
        
        try {
            if ($extension === 'json') {
                $data = json_decode(file_get_contents($filePath), true);
            } elseif ($extension === 'csv') {
                $data = $this->parseCsv($filePath);
            } else {
                $this->error('Unsupported file format. Use JSON or CSV.');
                return Command::FAILURE;
            }

            if (!is_array($data)) {
                $this->error('Invalid file format. Expected array of reviews.');
                return Command::FAILURE;
            }

            $imported = 0;
            DB::beginTransaction();

            foreach ($data as $review) {
                Testimonial::create([
                    'name' => $review['name'] ?? 'Anonymous',
                    'review' => $review['review'] ?? $review['text'] ?? '',
                    'rating' => $review['rating'] ?? 5,
                    'source' => $review['source'] ?? 'google_maps',
                    'source_url' => $review['source_url'] ?? 'https://maps.app.goo.gl/dmyTtsq4JUpbXd7BA',
                    'is_active' => true,
                    'order' => $imported,
                ]);
                $imported++;
            }

            DB::commit();
            $this->info("Successfully imported {$imported} reviews!");
            return Command::SUCCESS;
        } catch (\Exception $e) {
            DB::rollBack();
            $this->error('Error importing: ' . $e->getMessage());
            return Command::FAILURE;
        }
    }

    /**
     * Parse CSV file
     */
    protected function parseCsv(string $filePath): array
    {
        $data = [];
        $handle = fopen($filePath, 'r');
        
        if ($handle === false) {
            throw new \Exception('Could not open CSV file');
        }

        $headers = fgetcsv($handle);
        if ($headers === false) {
            fclose($handle);
            return [];
        }

        while (($row = fgetcsv($handle)) !== false) {
            $data[] = array_combine($headers, $row);
        }

        fclose($handle);
        return $data;
    }
}
