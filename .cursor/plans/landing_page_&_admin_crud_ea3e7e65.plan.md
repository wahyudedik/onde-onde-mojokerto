---
name: Landing Page & Admin CRUD
overview: Memperbaiki landing page dengan desain template, membuat seeder admin, dan membangun CRUD admin untuk mengelola konten landing page (menu, about, hero, contact) dengan tema onde-onde panas khas Mojokerto.
todos:
  - id: "1"
    content: "Buat migrations: add_role_to_users, create_menu_items_table, create_landing_contents_table"
    status: completed
  - id: "2"
    content: "Buat models: MenuItem, LandingContent dan update User model dengan method isAdmin()"
    status: completed
    dependencies:
      - "1"
  - id: "3"
    content: Buat AdminSeeder untuk user admin default
    status: completed
    dependencies:
      - "1"
  - id: "4"
    content: Buat middleware EnsureUserIsAdmin dan register di bootstrap/app.php
    status: completed
  - id: "5"
    content: "Buat controllers: LandingController, AdminController, MenuItemController, LandingContentController"
    status: completed
    dependencies:
      - "2"
      - "4"
  - id: "6"
    content: Setup admin routes dengan prefix /admin dan middleware auth+admin
    status: completed
    dependencies:
      - "4"
      - "5"
  - id: "7"
    content: "Redesign welcome.tsx dengan tema onde-onde: hero, menu, about, contact sections menggunakan font Dancing Script & Open Sans"
    status: completed
    dependencies:
      - "5"
  - id: "8"
    content: Buat admin dashboard page (Dashboard.tsx) dengan overview statistik
    status: completed
    dependencies:
      - "5"
      - "6"
  - id: "9"
    content: "Buat CRUD pages untuk menu items: Index, Create, Edit dengan form validation dan image upload"
    status: completed
    dependencies:
      - "5"
      - "6"
      - "8"
  - id: "10"
    content: Buat page edit landing content (hero, about, contact) dengan form sections
    status: completed
    dependencies:
      - "5"
      - "6"
      - "8"
---

# Rencana Implementasi Landing Page & Admin CRUD

## 1. Database & Models

### Migrations

- **`add_role_to_users_table.php`**: Tambah kolom `role` (enum: 'admin', 'user') ke tabel users
- **`create_menu_items_table.php`**: Tabel untuk menu onde-onde (nama, deskripsi, harga, gambar, kategori, is_active, order)
- **`create_landing_contents_table.php`**: Tabel untuk konten landing (hero_title, hero_subtitle, hero_image, about_title, about_description, about_image, contact_address, contact_phone, contact_email, opening_hours, map_url)
- **`create_testimonials_table.php`**: Tabel untuk testimoni pelanggan (opsional)

### Models

- **`MenuItem.php`**: Model untuk menu items dengan fillable dan relationships
- **`LandingContent.php`**: Model untuk konten landing (singleton pattern)
- Update **`User.php`**: Tambah method `isAdmin()` dan scope untuk admin

## 2. Seeder Admin

### `AdminSeeder.php`

- Buat user admin dengan:
- Email: `admin@ondeonde.com` (atau dari env)
- Password: `password` (atau dari env)
- Role: `admin`
- Update `DatabaseSeeder.php` untuk memanggil AdminSeeder

## 3. Landing Page (welcome.tsx)

### Desain & Styling

- Import font Google Fonts: **Dancing Script** (heading) dan **Open Sans** (body)
- Warna tema: Kuning/emas (#ffbe33, #ffc933) untuk onde-onde, coklat (#8B4513) sebagai aksen
- Layout responsive mengikuti struktur template landing

### Komponen

- **Hero Section**: Background image, judul besar dengan Dancing Script, subtitle, CTA button
- **Menu Section**: Grid menu items dari database dengan filter kategori, card design dengan gambar, nama, harga
- **About Section**: Deskripsi tentang onde-onde panas khas Mojokerto, gambar, tombol "Read More"
- **Contact Section**: Informasi kontak, jam buka, embed Google Maps dari URL yang diberikan
- **Footer**: Copyright, social media links

### Data Fetching

- Fetch menu items, landing content dari API endpoint
- Gunakan Inertia untuk passing data dari controller

## 4. Admin CRUD System

### Routes (`routes/web.php` atau `routes/admin.php`)

```php
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
    
    // Menu Items CRUD
    Route::resource('menu-items', MenuItemController::class);
    
    // Landing Content (singleton)
    Route::get('/landing-content', [LandingContentController::class, 'edit'])->name('landing-content.edit');
    Route::put('/landing-content', [LandingContentController::class, 'update'])->name('landing-content.update');
});
```



### Middleware

- **`EnsureUserIsAdmin.php`**: Middleware untuk memastikan user adalah admin

### Controllers

- **`AdminController.php`**: Dashboard dengan statistik
- **`MenuItemController.php`**: CRUD untuk menu items (index, create, store, edit, update, destroy)
- **`LandingContentController.php`**: Edit dan update konten landing (hero, about, contact)

### React Pages (Inertia)

- **`Admin/Dashboard.tsx`**: Dashboard admin dengan overview
- **`Admin/MenuItems/Index.tsx`**: List menu items dengan table, search, filter
- **`Admin/MenuItems/Create.tsx`**: Form create menu item dengan upload gambar
- **`Admin/MenuItems/Edit.tsx`**: Form edit menu item
- **`Admin/LandingContent/Edit.tsx`**: Form edit konten landing (hero, about, contact sections)

### Features

- Upload gambar untuk menu items (storage di `public/storage/menu-items`)
- Image preview sebelum upload
- Validation form dengan feedback
- Success/error notifications
- Delete confirmation modal

## 5. Controller untuk Landing Page

### `LandingController.php`

- Method `index()`: Fetch menu items (aktif saja), landing content, return ke Inertia welcome page
- Filter menu items berdasarkan kategori jika diperlukan

## 6. File Structure

```javascript
app/
  Http/
    Controllers/
      Admin/
        AdminController.php
        MenuItemController.php
        LandingContentController.php
      LandingController.php
    Middleware/
      EnsureUserIsAdmin.php
resources/
  js/
    pages/
      welcome.tsx (updated)
      admin/
        Dashboard.tsx
        MenuItems/
          Index.tsx
          Create.tsx
          Edit.tsx
        LandingContent/
          Edit.tsx
database/
  migrations/
    add_role_to_users_table.php
    create_menu_items_table.php
    create_landing_contents_table.php
  seeders/
    AdminSeeder.php
app/
  Models/
    MenuItem.php
    LandingContent.php
```



## 7. Styling & Assets

- Copy font files dari template jika diperlukan, atau gunakan Google Fonts CDN
- Warna tema onde-onde: Kuning keemasan (#ffbe33), coklat (#8B4513), putih (#ffffff)
- Responsive design dengan Tailwind CSS (sudah terintegrasi)
- Icon menggunakan Heroicons atau Font Awesome

## 8. Google Maps Integration

- Embed Google Maps menggunakan iframe dengan URL dari database
- Atau gunakan Google Maps JavaScript API jika diperlukan interaktif

## Implementation Order

1. Database migrations & models
2. Admin seeder
3. Middleware & routes