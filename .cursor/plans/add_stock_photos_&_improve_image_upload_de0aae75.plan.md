---
name: Add Stock Photos & Improve Image Upload
overview: Menambahkan foto-foto menarik dari stock photo services (Unsplash/Pexels) untuk landing page dan memastikan semua fitur upload/update gambar di admin panel berfungsi dengan baik.
todos:
  - id: update-default-images
    content: Update default images di LandingContent model dengan URL dari Unsplash/Pexels untuk hero dan about images
    status: completed
  - id: update-welcome-fallback
    content: Update welcome.tsx untuk menggunakan default images yang menarik sebagai fallback
    status: completed
    dependencies:
      - update-default-images
  - id: verify-upload-forms
    content: Verifikasi semua form upload (LandingContent, MenuItems, Testimonials) sudah lengkap dan berfungsi
    status: completed
  - id: add-image-preview
    content: Memastikan semua form memiliki image preview sebelum upload
    status: completed
    dependencies:
      - verify-upload-forms
  - id: add-image-validation
    content: Menambahkan validasi ukuran dan format gambar di semua form (max 2MB, jpg/jpeg/png/webp)
    status: completed
    dependencies:
      - verify-upload-forms
  - id: test-image-upload
    content: Test semua fitur upload dan update gambar di admin panel
    status: completed
    dependencies:
      - add-image-preview
      - add-image-validation
---

# Add Sto

ck Photos & Improve Image Upload

## Overview

Menambahkan foto-foto menarik dari stock photo services untuk landing page dan memastikan semua fitur upload/update gambar di admin panel berfungsi dengan baik.

## Implementation Plan

### 1. Menambahkan Default Images dari Stock Photos

- Update `app/Models/LandingContent.php` untuk menambahkan default image URLs dari Unsplash/Pexels:
- Hero image: foto onde-onde atau makanan tradisional Indonesia
- About image: foto proses pembuatan atau suasana toko
- Update `resources/js/pages/welcome.tsx` untuk menggunakan default images jika belum ada upload
- Menambahkan placeholder images untuk menu items jika belum ada gambar

### 2. Memastikan Upload Images Berfungsi

- Verifikasi semua form upload sudah lengkap:
- [resources/js/pages/admin/LandingContent/Edit.tsx](resources/js/pages/admin/LandingContent/Edit.tsx) - hero_image dan about_image
- [resources/js/pages/admin/MenuItems/Create.tsx](resources/js/pages/admin/MenuItems/Create.tsx) - image upload
- [resources/js/pages/admin/MenuItems/Edit.tsx](resources/js/pages/admin/MenuItems/Edit.tsx) - image update
- [resources/js/pages/admin/Testimonials/Create.tsx](resources/js/pages/admin/Testimonials/Create.tsx) - avatar upload
- [resources/js/pages/admin/Testimonials/Edit.tsx](resources/js/pages/admin/Testimonials/Edit.tsx) - avatar update

### 3. Menambahkan Image Preview & Validation

- Memastikan semua form memiliki image preview sebelum upload
- Menambahkan validasi ukuran file dan format (max 2MB, format: jpg, jpeg, png, webp)
- Menambahkan loading state saat upload

### 4. Menambahkan Image Management Features (Optional)

- Menambahkan fitur untuk menghapus gambar yang sudah di-upload
- Menambahkan crop/resize image sebelum upload (optional, bisa ditambahkan nanti)

### 5. Update Default Images di Database Seeder

- Membuat seeder untuk menambahkan default images ke database jika diperlukan
- Atau menggunakan URL langsung dari Unsplash/Pexels sebagai fallback

## Files to Modify

1. **app/Models/LandingContent.php**

- Update default hero_image dan about_image dengan URL dari Unsplash/Pexels

2. **resources/js/pages/welcome.tsx**

- Update fallback images untuk hero, about, dan menu items
- Menambahkan default images yang menarik

3. **resources/js/pages/admin/LandingContent/Edit.tsx**

- Verifikasi image preview sudah ada
- Memastikan upload berfungsi dengan baik

4. **resources/js/pages/admin/MenuItems/Create.tsx & Edit.tsx**

- Verifikasi image upload dan preview
- Memastikan validasi berfungsi

5. **resources/js/pages/admin/Testimonials/Create.tsx & Edit.tsx**

- Verifikasi avatar upload dan preview

## Stock Photo Sources

- Unsplash API: https://unsplash.com/documentation
- Pexels API: https://www.pexels.com/api/
- Atau menggunakan direct URLs dari Unsplash/Pexels (tidak perlu API key)

## Default Images yang Dibutuhkan

1. Hero Background: Onde-onde atau makanan tradisional Indonesia (1920x1080)
2. About Image: Proses pembuatan onde-onde atau suasana toko (800x600)
3. Menu Item Placeholder: Onde-onde dengan berbagai varian (400x300)
4. Testimonial Avatar Placeholder: Default avatar (200x200)

## Notes

- Semua images akan menggunakan URL dari stock photo services sebagai default
- Admin tetap bisa upload gambar sendiri melalui form yang sudah ada