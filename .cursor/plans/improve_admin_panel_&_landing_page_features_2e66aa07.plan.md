---
name: Improve Admin Panel & Landing Page Features
overview: "Menambahkan fitur-fitur penting yang masih kurang: toast notifications, search & filter, pagination, delete confirmation modal, SEO optimization, mobile menu, dan dokumentasi."
todos:
  - id: toast-notifications
    content: Setup toast notification system dan integrasikan dengan Inertia flash messages
    status: completed
  - id: search-filter-menu
    content: Tambahkan search & filter di MenuItems/Index (nama, kategori, status)
    status: completed
  - id: search-filter-testimonials
    content: Tambahkan search & filter di Testimonials/Index (nama, rating, status)
    status: completed
  - id: pagination-backend
    content: Implementasi pagination di MenuItemController dan TestimonialController
    status: completed
  - id: pagination-frontend
    content: Buat Pagination component dan integrasikan di Index pages
    status: completed
    dependencies:
      - pagination-backend
  - id: delete-modal
    content: Buat DeleteConfirmModal component dan ganti semua confirm() dengan modal
    status: completed
  - id: seo-meta-tags
    content: Tambahkan meta tags, Open Graph, dan structured data di welcome.tsx
    status: completed
  - id: sitemap-robots
    content: Buat SitemapController dan robots.txt untuk SEO
    status: completed
  - id: mobile-menu
    content: Tambahkan hamburger menu dan mobile navigation di welcome.tsx
    status: completed
  - id: readme-docs
    content: Buat README.md dengan dokumentasi lengkap setup dan penggunaan
    status: completed
---

# I

mprove Admin Panel & Landing Page Features

## Overview

Menambahkan fitur-fitur penting yang masih kurang untuk meningkatkan UX, performa, dan maintainability proyek.

## Implementation Plan

### 1. Toast Notifications System

- **Masalah**: Controller mengirim flash messages tapi tidak ada komponen untuk menampilkannya
- **Solusi**: 
- Install atau buat toast notification component (bisa menggunakan react-hot-toast atau sonner)
- Integrasikan dengan Inertia flash messages
- Tampilkan success/error messages di semua halaman admin
- Files: 
    - `resources/js/components/toast.tsx` atau install library
    - Update `resources/js/app.tsx` untuk setup toast provider
    - Update semua admin pages untuk menampilkan toast

### 2. Search & Filter di Admin Panel

- **Masalah**: Tidak ada search/filter di halaman Index
- **Solusi**:
- Tambahkan search bar di MenuItems/Index dan Testimonials/Index
- Filter berdasarkan nama, kategori (menu items), rating (testimonials)
- Filter berdasarkan status aktif/nonaktif
- Implementasi di frontend (client-side) atau backend (server-side)
- Files:
    - `resources/js/pages/admin/MenuItems/Index.tsx` - tambah search & filter UI
    - `resources/js/pages/admin/Testimonials/Index.tsx` - tambah search & filter UI
    - `app/Http/Controllers/Admin/MenuItemController.php` - tambah query filtering
    - `app/Http/Controllers/Admin/TestimonialController.php` - tambah query filtering

### 3. Pagination

- **Masalah**: Semua data di-load sekaligus tanpa pagination
- **Solusi**:
- Implementasi pagination di backend menggunakan Laravel paginate()
- Update controllers untuk return paginated data
- Tambahkan pagination component di frontend
- Files:
    - `app/Http/Controllers/Admin/MenuItemController.php` - ganti get() dengan paginate()
    - `app/Http/Controllers/Admin/TestimonialController.php` - ganti get() dengan paginate()
    - `resources/js/pages/admin/MenuItems/Index.tsx` - tambah pagination UI
    - `resources/js/pages/admin/Testimonials/Index.tsx` - tambah pagination UI
    - Buat reusable `Pagination.tsx` component

### 4. Delete Confirmation Modal

- **Masalah**: Menggunakan browser confirm() yang kurang user-friendly
- **Solusi**:
- Buat modal component menggunakan Dialog dari headlessui
- Ganti semua confirm() dengan modal yang lebih baik
- Tambahkan loading state saat delete
- Files:
    - `resources/js/components/DeleteConfirmModal.tsx` - reusable modal component
    - `resources/js/pages/admin/MenuItems/Index.tsx` - ganti confirm() dengan modal
    - `resources/js/pages/admin/Testimonials/Index.tsx` - ganti confirm() dengan modal

### 5. SEO Optimization

- **Masalah**: Meta tags, Open Graph, dan structured data belum lengkap
- **Solusi**:
- Tambahkan meta tags dinamis di welcome.tsx
- Open Graph tags untuk social media sharing
- Structured data (JSON-LD) untuk rich snippets
- Sitemap.xml dan robots.txt
- Files:
    - `resources/js/pages/welcome.tsx` - tambah meta tags di Head component
    - `routes/web.php` - tambah route untuk sitemap
    - `app/Http/Controllers/SitemapController.php` - generate sitemap
    - `public/robots.txt` - robots.txt file

### 6. Mobile Menu Navigation

- **Masalah**: Landing page belum memiliki mobile menu yang proper
- **Solusi**:
- Tambahkan hamburger menu untuk mobile
- Responsive navigation dengan slide-in menu
- Smooth transitions dan animations
- Files:
    - `resources/js/pages/welcome.tsx` - tambah mobile menu component
    - Update header section dengan hamburger icon

### 7. README Documentation

- **Masalah**: Tidak ada dokumentasi setup dan penggunaan
- **Solusi**:
- Buat README.md lengkap dengan:
    - Deskripsi proyek
    - Requirements
    - Installation steps
    - Configuration
    - Usage guide
    - Admin credentials
    - API endpoints (jika ada)
- Files:
    - `README.md` - dokumentasi lengkap

## Files to Create/Modify

### New Files

1. `resources/js/components/toast.tsx` atau install library
2. `resources/js/components/DeleteConfirmModal.tsx`
3. `resources/js/components/Pagination.tsx`
4. `app/Http/Controllers/SitemapController.php`
5. `public/robots.txt`
6. `README.md`

### Modified Files

1. `resources/js/app.tsx` - setup toast provider
2. `resources/js/pages/admin/MenuItems/Index.tsx` - search, filter, pagination, delete modal
3. `resources/js/pages/admin/Testimonials/Index.tsx` - search, filter, pagination, delete modal
4. `app/Http/Controllers/Admin/MenuItemController.php` - pagination & filtering
5. `app/Http/Controllers/Admin/TestimonialController.php` - pagination & filtering
6. `resources/js/pages/welcome.tsx` - SEO meta tags & mobile menu
7. `routes/web.php` - sitemap route

## Implementation Notes

- **Toast Library**: Bisa menggunakan `react-hot-toast` atau `sonner` yang sudah compatible dengan React
- **Pagination**: Gunakan Laravel's built-in pagination dengan Inertia
- **Search**: Bisa implementasi client-side untuk performa lebih cepat, atau server-side untuk data besar
- **SEO**: Pastikan semua meta tags dinamis berdasarkan konten dari database
- **Mobile Menu**: Gunakan Headless UI Dialog atau buat custom dengan Tailwind

## Dependencies

- react-hot-toast atau sonner (untuk toast notifications)
- @headlessui/react (untuk modal - mungkin sudah ada)
- Laravel pagination (built-in)

## Testing Checklist

- [ ] Toast notifications muncul setelah create/update/delete
- [ ] Search & filter berfungsi dengan baik
- [ ] Pagination bekerja dengan benar
- [ ] Delete modal muncul dan berfungsi
- [ ] SEO meta tags terlihat di browser dev tools