import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Edit, Trash2, Eye, EyeOff, Search, Filter, X } from 'lucide-react';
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
        title: 'Menu Items',
        href: '/admin/menu-items',
    },
];

interface MenuItem {
    id: number;
    name: string;
    description: string | null;
    price: number;
    image: string | null;
    category: string;
    is_active: boolean;
    order: number;
}

interface PaginatedMenuItems {
    data: MenuItem[];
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

export default function MenuItemsIndex({ menuItems }: { menuItems: PaginatedMenuItems | MenuItem[] }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<string>('all');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<{ id: number; name: string } | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Check if menuItems is paginated
    const isPaginated = 'data' in menuItems;
    const items = isPaginated ? menuItems.data : menuItems;
    const paginationLinks = isPaginated ? menuItems.links : null;

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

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
        router.delete(`/admin/menu-items/${itemToDelete.id}`, {
            preserveScroll: true,
            onFinish: () => {
                setIsDeleting(false);
                setDeleteModalOpen(false);
                setItemToDelete(null);
            },
        });
    };

    // Get unique categories
    const categories = useMemo(() => {
        const allItems = isPaginated ? menuItems.data : menuItems;
        const uniqueCategories = Array.from(new Set(allItems.map(item => item.category)));
        return uniqueCategories.sort();
    }, [menuItems, isPaginated]);

    // Handle search with debounce and server-side filtering
    useEffect(() => {
        if (isPaginated) {
            const timeoutId = setTimeout(() => {
                router.get('/admin/menu-items', {
                    search: searchQuery || undefined,
                    category: categoryFilter !== 'all' ? categoryFilter : undefined,
                    status: statusFilter !== 'all' ? statusFilter : undefined,
                }, {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                });
            }, 300);

            return () => clearTimeout(timeoutId);
        }
    }, [searchQuery, categoryFilter, statusFilter, isPaginated]);

    // Client-side filtering for non-paginated (fallback)
    const filteredMenuItems = useMemo(() => {
        if (isPaginated) {
            return items; // Server-side filtering
        }
        return items.filter(item => {
            const matchesSearch = searchQuery === '' || 
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
            
            const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
            
            const matchesStatus = statusFilter === 'all' || 
                (statusFilter === 'active' && item.is_active) ||
                (statusFilter === 'inactive' && !item.is_active);

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [items, searchQuery, categoryFilter, statusFilter, isPaginated]);

    const hasActiveFilters = searchQuery !== '' || categoryFilter !== 'all' || statusFilter !== 'all';

    const clearFilters = () => {
        setSearchQuery('');
        setCategoryFilter('all');
        setStatusFilter('all');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Menu Items" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Menu Items</h1>
                        <p className="mt-1 text-gray-600">Kelola menu items untuk landing page</p>
                    </div>
                    <Link href="/admin/menu-items/create">
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Menu Item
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
                                placeholder="Cari menu item..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            <option value="all">Semua Kategori</option>
                            {categories.map(category => (
                                <option key={category} value={category}>{category}</option>
                            ))}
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
                        <p className="text-gray-500">Belum ada menu items</p>
                        <Link href="/admin/menu-items/create" className="mt-4">
                            <Button variant="outline">
                                <Plus className="mr-2 h-4 w-4" />
                                Tambah Menu Item Pertama
                            </Button>
                        </Link>
                    </div>
                ) : filteredMenuItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12">
                        <p className="text-gray-500">Tidak ada menu items yang sesuai dengan filter</p>
                        {hasActiveFilters && (
                            <Button variant="outline" onClick={clearFilters} className="mt-4">
                                <X className="mr-2 h-4 w-4" />
                                Reset Filter
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        {isPaginated ? (
                            <div className="mb-2 text-sm text-gray-600">
                                Menampilkan {menuItems.data.length} dari {menuItems.total} menu items
                            </div>
                        ) : (
                            <div className="mb-2 text-sm text-gray-600">
                                Menampilkan {filteredMenuItems.length} dari {items.length} menu items
                            </div>
                        )}
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-4 text-left">Gambar</th>
                                    <th className="p-4 text-left">Nama</th>
                                    <th className="p-4 text-left">Kategori</th>
                                    <th className="p-4 text-left">Harga</th>
                                    <th className="p-4 text-left">Status</th>
                                    <th className="p-4 text-left">Order</th>
                                    <th className="p-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(isPaginated ? items : filteredMenuItems).map((item) => (
                                    <tr key={item.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                                        <td className="p-4">
                                            {item.image ? (
                                                <img
                                                    src={getImageUrl(item.image) || ''}
                                                    alt={item.name}
                                                    className="h-16 w-16 rounded object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-16 w-16 items-center justify-center rounded bg-gray-200 text-gray-400">
                                                    No Image
                                                </div>
                                            )}
                                        </td>
                                        <td className="p-4 font-medium">{item.name}</td>
                                        <td className="p-4">{item.category}</td>
                                        <td className="p-4">{formatPrice(item.price)}</td>
                                        <td className="p-4">
                                            {item.is_active ? (
                                                <span className="flex items-center gap-1 text-green-600">
                                                    <Eye className="h-4 w-4" />
                                                    Aktif
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1 text-gray-400">
                                                    <EyeOff className="h-4 w-4" />
                                                    Nonaktif
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4">{item.order}</td>
                                        <td className="p-4">
                                            <div className="flex justify-end gap-2">
                                                <Link href={`/admin/menu-items/${item.id}/edit`}>
                                                    <Button variant="outline" size="sm">
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                </Link>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleDeleteClick(item.id, item.name)}
                                                    className="text-red-600 hover:text-red-700"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {isPaginated && paginationLinks && (
                            <div className="mt-6">
                                <Pagination links={paginationLinks} />
                            </div>
                        )}
                    </div>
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
                    title="Hapus Menu Item"
                    description="Apakah Anda yakin ingin menghapus menu item ini? Tindakan ini tidak dapat dibatalkan."
                    itemName={itemToDelete?.name}
                    isLoading={isDeleting}
                />
            </div>
        </AppLayout>
    );
}

