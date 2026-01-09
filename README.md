# Onde-Onde Panas Khas Mojokerto

Website landing page untuk bisnis onde-onde panas khas Mojokerto dengan admin panel untuk mengelola konten, menu, dan testimoni.

## Deskripsi

Aplikasi web berbasis Laravel dengan Inertia.js dan React untuk menampilkan landing page yang menarik dan admin panel yang mudah digunakan. Website ini menampilkan menu onde-onde, informasi kontak, testimoni pelanggan, dan integrasi dengan WhatsApp dan GoFood.

## Fitur

- **Landing Page Modern**: Desain responsif dengan tema onde-onde panas khas Mojokerto
- **Admin Panel**: CRUD lengkap untuk mengelola:
  - Menu items dengan gambar
  - Landing page content (hero, about, contact)
  - Testimonials/ulasan pelanggan
- **Search & Filter**: Pencarian dan filter di admin panel
- **Pagination**: Pagination untuk data yang banyak
- **Toast Notifications**: Notifikasi sukses/error yang user-friendly
- **Delete Confirmation Modal**: Modal konfirmasi sebelum menghapus data
- **SEO Optimization**: Meta tags, Open Graph, structured data (JSON-LD)
- **Mobile Responsive**: Menu mobile dengan hamburger icon
- **WhatsApp Integration**: Link langsung ke WhatsApp
- **GoFood Integration**: Link ke halaman GoFood

## Requirements

- PHP >= 8.2
- Composer
- Node.js >= 18.x dan npm
- MySQL/PostgreSQL/SQLite
- Laravel >= 12.0

## Installation

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd onde-onde-panas-khas-mojokerto-by-derums
   ```

2. **Install dependencies**
   ```bash
   composer install
   npm install
   ```

3. **Setup environment**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Configure database**
   
   Edit `.env` file dan sesuaikan konfigurasi database:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=nama_database
   DB_USERNAME=username
   DB_PASSWORD=password
   ```

5. **Run migrations dan seeders**
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

6. **Setup storage link**
   ```bash
   php artisan storage:link
   ```

7. **Build assets**
   ```bash
   npm run build
   ```

## Development

Untuk development, jalankan:

```bash
# Terminal 1: Laravel server
php artisan serve

# Terminal 2: Vite dev server
npm run dev
```

Atau gunakan script yang sudah disediakan:

```bash
composer run dev
```

## Admin Credentials

Setelah menjalankan seeder, default admin credentials:

- **Email**: `admin@ondeonde.com` (atau sesuai `ADMIN_EMAIL` di `.env`)
- **Password**: `password` (atau sesuai `ADMIN_PASSWORD` di `.env`)

**PENTING**: Ganti password default setelah pertama kali login!

Untuk mengubah credentials, edit file `.env`:
```env
ADMIN_EMAIL=your-email@example.com
ADMIN_PASSWORD=your-secure-password
```

Kemudian jalankan seeder lagi:
```bash
php artisan db:seed --class=AdminSeeder
```

## Usage

### Admin Panel

1. Login dengan credentials admin
2. Akses admin panel di `/admin/dashboard`
3. Kelola konten:
   - **Menu Items**: Tambah, edit, hapus menu items
   - **Landing Content**: Edit konten landing page (hero, about, contact)
   - **Testimonials**: Kelola ulasan pelanggan

### Landing Page

Landing page dapat diakses di `/` dengan fitur:
- Hero section dengan CTA buttons
- Menu items section
- About section
- Testimonials section
- Contact section dengan map, WhatsApp, dan GoFood links

## File Structure

```
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Admin/
│   │   │   │   ├── AdminController.php
│   │   │   │   ├── MenuItemController.php
│   │   │   │   ├── LandingContentController.php
│   │   │   │   └── TestimonialController.php
│   │   │   ├── LandingController.php
│   │   │   └── SitemapController.php
│   │   └── Middleware/
│   │       └── EnsureUserIsAdmin.php
│   └── Models/
│       ├── MenuItem.php
│       ├── LandingContent.php
│       └── Testimonial.php
├── database/
│   ├── migrations/
│   └── seeders/
│       ├── AdminSeeder.php
│       └── DatabaseSeeder.php
├── resources/
│   ├── js/
│   │   ├── components/
│   │   │   ├── DeleteConfirmModal.tsx
│   │   │   └── Pagination.tsx
│   │   ├── hooks/
│   │   │   └── use-flash-messages.ts
│   │   └── pages/
│   │       ├── welcome.tsx
│   │       └── admin/
│   └── views/
└── routes/
    └── web.php
```

## API Endpoints

### Public Routes
- `GET /` - Landing page
- `GET /sitemap.xml` - Sitemap untuk SEO

### Admin Routes (requires authentication & admin role)
- `GET /admin/dashboard` - Admin dashboard
- `GET /admin/menu-items` - List menu items
- `POST /admin/menu-items` - Create menu item
- `GET /admin/menu-items/{id}/edit` - Edit menu item
- `PUT /admin/menu-items/{id}` - Update menu item
- `DELETE /admin/menu-items/{id}` - Delete menu item
- `GET /admin/testimonials` - List testimonials
- `POST /admin/testimonials` - Create testimonial
- `GET /admin/testimonials/{id}/edit` - Edit testimonial
- `PUT /admin/testimonials/{id}` - Update testimonial
- `DELETE /admin/testimonials/{id}` - Delete testimonial
- `GET /admin/landing-content` - Edit landing content
- `PUT /admin/landing-content` - Update landing content

## Configuration

### Environment Variables

Tambahkan ke `.env`:

```env
# Admin credentials
ADMIN_EMAIL=admin@ondeonde.com
ADMIN_PASSWORD=password

# App configuration
APP_NAME="Onde-Onde Panas Khas Mojokerto"
APP_URL=http://localhost:8000
```

### Storage

Pastikan storage link sudah dibuat:
```bash
php artisan storage:link
```

File upload akan disimpan di `storage/app/public/`:
- Menu items: `storage/app/public/menu-items/`
- Testimonials: `storage/app/public/testimonials/`
- Landing content: `storage/app/public/landing/`

## Testing

```bash
php artisan test
```

## Production

1. **Optimize**
   ```bash
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

2. **Build assets**
   ```bash
   npm run build
   ```

3. **Set environment**
   - Set `APP_ENV=production`
   - Set `APP_DEBUG=false`
   - Set `APP_URL` ke domain production

## Troubleshooting

### Storage link tidak berfungsi
```bash
php artisan storage:link
```

### Permission denied pada storage
```bash
chmod -R 775 storage bootstrap/cache
```

### Assets tidak ter-load
```bash
npm run build
php artisan optimize:clear
```

## Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

MIT License

## Support

Untuk pertanyaan atau bantuan, silakan buat issue di repository ini.

