import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Edit, Trash2, Star, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useMemo, useEffect } from 'react';
import Pagination from '@/components/Pagination';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin',
        href: '/admin/dashboard',
    },
    {
        title: 'Testimonials',
        href: '/admin/testimonials',
    },
];

interface Testimonial {
    id: number;
    name: string;
    review: string;
    rating: number;
    avatar: string | null;
    source: string | null;
    is_active: boolean;
    order: number;
}

interface PaginatedTestimonials {
    data: Testimonial[];
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

export default function TestimonialsIndex({ testimonials }: { testimonials: PaginatedTestimonials | Testimonial[] }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [ratingFilter, setRatingFilter] = useState<string>('all');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<{ id: number; name: string } | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Check if testimonials is paginated
    const isPaginated = 'data' in testimonials;
    const items = isPaginated ? testimonials.data : testimonials;
    const paginationLinks = isPaginated ? testimonials.links : null;

    const getImageUrl = (imagePath: string | null) => {
        if (!imagePath) return null;
        return imagePath.startsWith('http') 
            ? imagePath 
            : `/storage/${imagePath}`;
    };

    const handleDeleteClick = (id: number, name: string) => {
        setItemToDelete({ id, name });
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (!itemToDelete) return;

        setIsDeleting(true);
        router.delete(`/admin/testimonials/${itemToDelete.id}`, {
            preserveScroll: true,
            onFinish: () => {
                setIsDeleting(false);
                setDeleteModalOpen(false);
                setItemToDelete(null);
            },
        });
    };

    // Handle search with debounce and server-side filtering
    useEffect(() => {
        if (isPaginated) {
            const timeoutId = setTimeout(() => {
                router.get('/admin/testimonials', {
                    search: searchQuery || undefined,
                    rating: ratingFilter !== 'all' ? ratingFilter : undefined,
                    status: statusFilter !== 'all' ? statusFilter : undefined,
                }, {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                });
            }, 300);

            return () => clearTimeout(timeoutId);
        }
    }, [searchQuery, ratingFilter, statusFilter, isPaginated]);

    // Client-side filtering for non-paginated (fallback)
    const filteredTestimonials = useMemo(() => {
        if (isPaginated) {
            return items; // Server-side filtering
        }
        return items.filter(testimonial => {
            const matchesSearch = searchQuery === '' || 
                testimonial.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                testimonial.review.toLowerCase().includes(searchQuery.toLowerCase());
            
            const matchesRating = ratingFilter === 'all' || 
                testimonial.rating.toString() === ratingFilter;
            
            const matchesStatus = statusFilter === 'all' || 
                (statusFilter === 'active' && testimonial.is_active) ||
                (statusFilter === 'inactive' && !testimonial.is_active);

            return matchesSearch && matchesRating && matchesStatus;
        });
    }, [items, searchQuery, ratingFilter, statusFilter, isPaginated]);

    const hasActiveFilters = searchQuery !== '' || ratingFilter !== 'all' || statusFilter !== 'all';

    const clearFilters = () => {
        setSearchQuery('');
        setRatingFilter('all');
        setStatusFilter('all');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Testimonials" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Testimonials</h1>
                        <p className="mt-1 text-gray-600">Kelola ulasan dan testimoni pelanggan</p>
                    </div>
                    <Link href="/admin/testimonials/create">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Testimonial
                        </Button>
                    </Link>
                </div>

                {/* Search and Filter Section */}
                <div className="flex flex-col gap-4 rounded-lg border bg-white p-4 dark:bg-gray-800 md:flex-row md:items-center">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <Input
                                type="text"
                                placeholder="Cari nama atau ulasan..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <select
                            value={ratingFilter}
                            onChange={(e) => setRatingFilter(e.target.value)}
                            className="rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            <option value="all">Semua Rating</option>
                            <option value="5">5 Bintang</option>
                            <option value="4">4 Bintang</option>
                            <option value="3">3 Bintang</option>
                            <option value="2">2 Bintang</option>
                            <option value="1">1 Bintang</option>
                        </select>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            <option value="all">Semua Status</option>
                            <option value="active">Aktif</option>
                            <option value="inactive">Nonaktif</option>
                        </select>
                        {hasActiveFilters && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={clearFilters}
                                className="flex items-center gap-1"
                            >
                                <X className="h-4 w-4" />
                                Reset
                            </Button>
                        )}
                    </div>
                </div>

                {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12">
                        <p className="text-gray-500">Belum ada testimonials</p>
                        <Link href="/admin/testimonials/create" className="mt-4">
                            <Button variant="outline">
                                <Plus className="mr-2 h-4 w-4" />
                                Tambah Testimonial Pertama
                            </Button>
                        </Link>
                    </div>
                ) : (!isPaginated && filteredTestimonials.length === 0) ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12">
                        <p className="text-gray-500">Tidak ada testimonials yang sesuai dengan filter</p>
                        {hasActiveFilters && (
                            <Button variant="outline" onClick={clearFilters} className="mt-4">
                                <X className="mr-2 h-4 w-4" />
                                Reset Filter
                            </Button>
                        )}
                    </div>
                ) : (
                    <>
                        {isPaginated ? (
                            <div className="text-sm text-gray-600">
                                Menampilkan {testimonials.data.length} dari {testimonials.total} testimonials
                            </div>
                        ) : (
                            <div className="text-sm text-gray-600">
                                Menampilkan {filteredTestimonials.length} dari {items.length} testimonials
                            </div>
                        )}
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {(isPaginated ? items : filteredTestimonials).map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800"
                            >
                                <div className="mb-4 flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        {testimonial.avatar ? (
                                            <img
                                                src={getImageUrl(testimonial.avatar) || ''}
                                                alt={testimonial.name}
                                                className="h-12 w-12 rounded-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 text-gray-500">
                                                {testimonial.name.charAt(0).toUpperCase()}
                                            </div>
                                        )}
                                        <div>
                                            <h3 className="font-semibold">{testimonial.name}</h3>
                                            <div className="flex items-center gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`h-4 w-4 ${
                                                            i < testimonial.rating
                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                : 'text-gray-300'
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    {testimonial.is_active ? (
                                        <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-600">
                                            Aktif
                                        </span>
                                    ) : (
                                        <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
                                            Nonaktif
                                        </span>
                                    )}
                                </div>
                                <p className="mb-4 line-clamp-3 text-sm text-gray-600">{testimonial.review}</p>
                                {testimonial.source && (
                                    <p className="mb-4 text-xs text-gray-400">Sumber: {testimonial.source}</p>
                                )}
                                <div className="flex justify-end gap-2">
                                    <Link href={`/admin/testimonials/${testimonial.id}/edit`}>
                                        <Button variant="outline" size="sm">
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleDeleteClick(testimonial.id, testimonial.name)}
                                        className="text-red-600 hover:text-red-700"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                            ))}
                        </div>
                        {isPaginated && paginationLinks && (
                            <div className="mt-6">
                                <Pagination links={paginationLinks} />
                            </div>
                        )}
                    </>
                )}

                <DeleteConfirmModal
                    isOpen={deleteModalOpen}
                    onClose={() => {
                        if (!isDeleting) {
                            setDeleteModalOpen(false);
                            setItemToDelete(null);
                        }
                    }}
                    onConfirm={handleDeleteConfirm}
                    title="Hapus Testimonial"
                    description="Apakah Anda yakin ingin menghapus testimonial ini? Tindakan ini tidak dapat dibatalkan."
                    itemName={itemToDelete?.name}
                    isLoading={isDeleting}
                />
            </div>
        </AppLayout>
    );
}

