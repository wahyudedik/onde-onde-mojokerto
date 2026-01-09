import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { useState } from 'react';
import { Star } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin',
        href: '/admin/dashboard',
    },
    {
        title: 'Testimonials',
        href: '/admin/testimonials',
    },
    {
        title: 'Edit Testimonial',
        href: '#',
    },
];

interface Testimonial {
    id: number;
    name: string;
    review: string;
    rating: number;
    avatar: string | null;
    source: string | null;
    source_url: string | null;
    is_active: boolean;
    order: number;
}

export default function TestimonialsEdit({ testimonial }: { testimonial: Testimonial }) {
    const { data, setData, post, processing, errors } = useForm({
        name: testimonial.name,
        review: testimonial.review,
        rating: testimonial.rating,
        avatar: null as File | null,
        source: testimonial.source || 'google_maps',
        source_url: testimonial.source_url || 'https://maps.app.goo.gl/dmyTtsq4JUpbXd7BA',
        is_active: testimonial.is_active,
        order: testimonial.order,
        _method: 'PUT' as const,
    });

    const [imagePreview, setImagePreview] = useState<string | null>(
        testimonial.avatar ? `/storage/${testimonial.avatar}` : null
    );

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
            
            setData('avatar', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/admin/testimonials/${testimonial.id}`, {
            forceFormData: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Testimonial" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Edit Testimonial</h1>
                        <p className="mt-1 text-gray-600">Edit testimonial pelanggan</p>
                    </div>
                    <Link href="/admin/testimonials">
                        <Button variant="outline">Kembali</Button>
                    </Link>
                </div>

                <form onSubmit={submit} className="max-w-2xl space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nama *</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            placeholder="Nama pelanggan"
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="review">Ulasan *</Label>
                        <textarea
                            id="review"
                            value={data.review}
                            onChange={(e) => setData('review', e.target.value)}
                            required
                            className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Tulis ulasan pelanggan di sini..."
                        />
                        <InputError message={errors.review} />
                    </div>

                    <div className="space-y-2">
                        <Label>Rating *</Label>
                        <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((rating) => (
                                <button
                                    key={rating}
                                    type="button"
                                    onClick={() => setData('rating', rating)}
                                    className="focus:outline-none"
                                >
                                    <Star
                                        className={`h-8 w-8 ${
                                            rating <= data.rating
                                                ? 'fill-yellow-400 text-yellow-400'
                                                : 'text-gray-300'
                                        }`}
                                    />
                                </button>
                            ))}
                            <span className="ml-2 text-sm text-gray-600">{data.rating} / 5</span>
                        </div>
                        <InputError message={errors.rating} />
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="source">Sumber</Label>
                            <Input
                                id="source"
                                value={data.source}
                                onChange={(e) => setData('source', e.target.value)}
                                placeholder="google_maps"
                            />
                            <InputError message={errors.source} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="order">Urutan</Label>
                            <Input
                                id="order"
                                type="number"
                                min="0"
                                value={data.order}
                                onChange={(e) => setData('order', parseInt(e.target.value) || 0)}
                            />
                            <InputError message={errors.order} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="source_url">URL Sumber (Google Maps)</Label>
                        <Input
                            id="source_url"
                            type="url"
                            value={data.source_url}
                            onChange={(e) => setData('source_url', e.target.value)}
                            placeholder="https://maps.app.goo.gl/..."
                        />
                        <InputError message={errors.source_url} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="avatar">Foto Profil</Label>
                        <Input
                            id="avatar"
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,image/webp"
                            onChange={handleImageChange}
                        />
                        <p className="text-sm text-gray-500">
                            Format: JPG, PNG, atau WEBP. Maksimal 2MB
                        </p>
                        {imagePreview && (
                            <div className="mt-4">
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="h-24 w-24 rounded-full object-cover"
                                />
                            </div>
                        )}
                        <InputError message={errors.avatar} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="is_active">Status</Label>
                        <div className="flex items-center gap-2">
                            <input
                                id="is_active"
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) => setData('is_active', e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300"
                            />
                            <Label htmlFor="is_active" className="font-normal">
                                Aktif
                            </Label>
                        </div>
                        <InputError message={errors.is_active} />
                    </div>

                    <div className="flex gap-4">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </Button>
                        <Link href="/admin/testimonials">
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

