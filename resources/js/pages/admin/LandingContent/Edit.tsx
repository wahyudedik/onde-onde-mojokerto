import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin',
        href: '/admin/dashboard',
    },
    {
        title: 'Landing Content',
        href: '/admin/landing-content',
    },
];

interface LandingContent {
    id: number;
    hero_title: string | null;
    hero_subtitle: string | null;
    hero_image: string | null;
    about_title: string | null;
    about_description: string | null;
    about_image: string | null;
    contact_address: string | null;
    contact_phone: string | null;
    contact_email: string | null;
    opening_hours: string | null;
    map_url: string | null;
    gofood_url: string | null;
}

export default function LandingContentEdit({ landingContent }: { landingContent: LandingContent }) {
    const { data, setData, post, processing, errors } = useForm({
        hero_title: landingContent.hero_title || '',
        hero_subtitle: landingContent.hero_subtitle || '',
        hero_image: null as File | null,
        about_title: landingContent.about_title || '',
        about_description: landingContent.about_description || '',
        about_image: null as File | null,
        contact_address: landingContent.contact_address || '',
        contact_phone: landingContent.contact_phone || '',
        contact_email: landingContent.contact_email || '',
        opening_hours: landingContent.opening_hours || '',
        map_url: landingContent.map_url || '',
        gofood_url: landingContent.gofood_url || '',
        _method: 'PUT' as const,
    });

    const [heroImagePreview, setHeroImagePreview] = useState<string | null>(
        landingContent.hero_image ? `/storage/${landingContent.hero_image}` : null
    );
    const [aboutImagePreview, setAboutImagePreview] = useState<string | null>(
        landingContent.about_image ? `/storage/${landingContent.about_image}` : null
    );

    const handleHeroImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file size (max 2MB)
            if (file.size > 2 * 1024 * 1024) {
                alert('Ukuran file maksimal 2MB');
                e.target.value = '';
                return;
            }
            
            // Validate file type
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (!validTypes.includes(file.type)) {
                alert('Format file harus JPG, PNG, atau WEBP');
                e.target.value = '';
                return;
            }
            
            setData('hero_image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setHeroImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAboutImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file size (max 2MB)
            if (file.size > 2 * 1024 * 1024) {
                alert('Ukuran file maksimal 2MB');
                e.target.value = '';
                return;
            }
            
            // Validate file type
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (!validTypes.includes(file.type)) {
                alert('Format file harus JPG, PNG, atau WEBP');
                e.target.value = '';
                return;
            }
            
            setData('about_image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAboutImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/landing-content', {
            forceFormData: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Landing Content" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Edit Landing Content</h1>
                        <p className="mt-1 text-gray-600">Edit konten hero, about, dan contact untuk landing page</p>
                    </div>
                    <Link href="/admin/dashboard">
                        <Button variant="outline">Kembali</Button>
                    </Link>
                </div>

                <form onSubmit={submit} className="space-y-8">
                    {/* Hero Section */}
                    <div className="rounded-lg border p-6">
                        <h2 className="mb-4 text-xl font-semibold">Hero Section</h2>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="hero_title">Judul Hero</Label>
                                <Input
                                    id="hero_title"
                                    value={data.hero_title}
                                    onChange={(e) => setData('hero_title', e.target.value)}
                                    placeholder="Onde-Onde Panas Khas Mojokerto"
                                />
                                <InputError message={errors.hero_title} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="hero_subtitle">Subtitle Hero</Label>
                                <textarea
                                    id="hero_subtitle"
                                    value={data.hero_subtitle}
                                    onChange={(e) => setData('hero_subtitle', e.target.value)}
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Rasakan kelezatan onde-onde panas yang menggugah selera"
                                />
                                <InputError message={errors.hero_subtitle} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="hero_image">Gambar Hero</Label>
                                <Input
                                    id="hero_image"
                                    type="file"
                                    accept="image/jpeg,image/jpg,image/png,image/webp"
                                    onChange={handleHeroImageChange}
                                />
                                <p className="text-sm text-gray-500">
                                    Format: JPG, PNG, atau WEBP. Maksimal 2MB
                                </p>
                                {heroImagePreview && (
                                    <div className="mt-4">
                                        <img
                                            src={heroImagePreview}
                                            alt="Hero Preview"
                                            className="h-64 w-full rounded object-cover"
                                        />
                                    </div>
                                )}
                                <InputError message={errors.hero_image} />
                            </div>
                        </div>
                    </div>

                    {/* About Section */}
                    <div className="rounded-lg border p-6">
                        <h2 className="mb-4 text-xl font-semibold">About Section</h2>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="about_title">Judul About</Label>
                                <Input
                                    id="about_title"
                                    value={data.about_title}
                                    onChange={(e) => setData('about_title', e.target.value)}
                                    placeholder="Tentang Kami"
                                />
                                <InputError message={errors.about_title} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="about_description">Deskripsi About</Label>
                                <textarea
                                    id="about_description"
                                    value={data.about_description}
                                    onChange={(e) => setData('about_description', e.target.value)}
                                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Kami menghadirkan onde-onde panas khas Mojokerto..."
                                />
                                <InputError message={errors.about_description} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="about_image">Gambar About</Label>
                                <Input
                                    id="about_image"
                                    type="file"
                                    accept="image/jpeg,image/jpg,image/png,image/webp"
                                    onChange={handleAboutImageChange}
                                />
                                <p className="text-sm text-gray-500">
                                    Format: JPG, PNG, atau WEBP. Maksimal 2MB
                                </p>
                                {aboutImagePreview && (
                                    <div className="mt-4">
                                        <img
                                            src={aboutImagePreview}
                                            alt="About Preview"
                                            className="h-64 w-full rounded object-cover"
                                        />
                                    </div>
                                )}
                                <InputError message={errors.about_image} />
                            </div>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="rounded-lg border p-6">
                        <h2 className="mb-4 text-xl font-semibold">Contact Section</h2>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="contact_address">Alamat</Label>
                                <textarea
                                    id="contact_address"
                                    value={data.contact_address}
                                    onChange={(e) => setData('contact_address', e.target.value)}
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Jl. Raya Mojokerto, Mojokerto, Jawa Timur"
                                />
                                <InputError message={errors.contact_address} />
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="contact_phone">Telepon</Label>
                                    <Input
                                        id="contact_phone"
                                        value={data.contact_phone}
                                        onChange={(e) => setData('contact_phone', e.target.value)}
                                        placeholder="+62 XXX XXXX XXXX"
                                    />
                                    <InputError message={errors.contact_phone} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="contact_email">Email</Label>
                                    <Input
                                        id="contact_email"
                                        type="email"
                                        value={data.contact_email}
                                        onChange={(e) => setData('contact_email', e.target.value)}
                                        placeholder="info@ondeonde.com"
                                    />
                                    <InputError message={errors.contact_email} />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="opening_hours">Jam Buka</Label>
                                <Input
                                    id="opening_hours"
                                    value={data.opening_hours}
                                    onChange={(e) => setData('opening_hours', e.target.value)}
                                    placeholder="Setiap Hari: 08:00 - 20:00 WIB"
                                />
                                <InputError message={errors.opening_hours} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="map_url">URL Google Maps (Embed URL)</Label>
                                <Input
                                    id="map_url"
                                    type="url"
                                    value={data.map_url}
                                    onChange={(e) => setData('map_url', e.target.value)}
                                    placeholder="https://www.google.com/maps/embed?pb=..."
                                />
                                <InputError message={errors.map_url} />
                                <p className="text-sm text-gray-500">
                                    Dapatkan embed URL dari Google Maps dengan klik Share → Embed a map
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="gofood_url">URL GoFood</Label>
                                <Input
                                    id="gofood_url"
                                    type="url"
                                    value={data.gofood_url}
                                    onChange={(e) => setData('gofood_url', e.target.value)}
                                    placeholder="https://gofood.co.id/..."
                                />
                                <InputError message={errors.gofood_url} />
                                <p className="text-sm text-gray-500">
                                    Link ke halaman GoFood restoran
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </Button>
                        <Link href="/admin/dashboard">
                            <Button type="button" variant="outline">
                                Batal
                            </Button>
                        </Link>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}

