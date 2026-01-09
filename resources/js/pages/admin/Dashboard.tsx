import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Package, Users, ShoppingBag, Settings, MessageSquare, Home, Plus, Edit, TrendingUp, Star, BarChart3, Clock } from 'lucide-react';
import adminRoutes from '@/routes/admin';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin Dashboard',
        href: '/admin/dashboard',
    },
];

interface Stats {
    totalMenuItems: number;
    activeMenuItems: number;
    totalTestimonials: number;
    activeTestimonials: number;
    totalUsers: number;
    totalAdmins: number;
}

interface Analytics {
    averageRating: number;
    totalRating: number;
    menuItemsByCategory: Array<{ category: string; count: number }>;
    testimonialsByRating: Array<{ rating: number; count: number }>;
    recentMenuItems: Array<{
        id: number;
        name: string;
        category: string;
        is_active: boolean;
        created_at: string;
    }>;
    recentTestimonials: Array<{
        id: number;
        name: string;
        rating: number;
        is_active: boolean;
        created_at: string;
    }>;
    menuItemsCreatedThisMonth: number;
    testimonialsCreatedThisMonth: number;
    menuItemsCreatedLastMonth: number;
    testimonialsCreatedLastMonth: number;
}

export default function AdminDashboard({ stats, analytics }: { stats: Stats; analytics?: Analytics }) {
    // Fallback jika analytics tidak ada
    const analyticsData: Analytics = analytics || {
        averageRating: 0,
        totalRating: 0,
        menuItemsByCategory: [],
        testimonialsByRating: [],
        recentMenuItems: [],
        recentTestimonials: [],
        menuItemsCreatedThisMonth: 0,
        testimonialsCreatedThisMonth: 0,
        menuItemsCreatedLastMonth: 0,
        testimonialsCreatedLastMonth: 0,
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const calculateGrowth = (current: number, previous: number) => {
        if (previous === 0) return current > 0 ? 100 : 0;
        return ((current - previous) / previous) * 100;
    };

    const menuItemsGrowth = calculateGrowth(
        analyticsData.menuItemsCreatedThisMonth,
        analyticsData.menuItemsCreatedLastMonth
    );
    const testimonialsGrowth = calculateGrowth(
        analyticsData.testimonialsCreatedThisMonth,
        analyticsData.testimonialsCreatedLastMonth
    );
    const statCards = [
        {
            title: 'Total Menu Items',
            value: stats.totalMenuItems,
            icon: Package,
            color: 'bg-blue-500',
            href: adminRoutes.menuItems.index().url,
        },
        {
            title: 'Active Menu Items',
            value: stats.activeMenuItems,
            icon: ShoppingBag,
            color: 'bg-green-500',
            href: adminRoutes.menuItems.index().url,
        },
        {
            title: 'Total Testimonials',
            value: stats.totalTestimonials,
            icon: MessageSquare,
            color: 'bg-yellow-500',
            href: adminRoutes.testimonials.index().url,
        },
        {
            title: 'Active Testimonials',
            value: stats.activeTestimonials,
            icon: MessageSquare,
            color: 'bg-pink-500',
            href: adminRoutes.testimonials.index().url,
        },
        {
            title: 'Total Users',
            value: stats.totalUsers,
            icon: Users,
            color: 'bg-purple-500',
        },
        {
            title: 'Admins',
            value: stats.totalAdmins,
            icon: Users,
            color: 'bg-orange-500',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                        <p className="mt-1 text-gray-600">Kelola konten landing page dan menu items</p>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {statCards.map((stat, index) => {
                        const Icon = stat.icon;
                        const content = (
                            <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                                        <p className="mt-2 text-3xl font-bold">{stat.value}</p>
                                    </div>
                                    <div className={`rounded-full ${stat.color} p-3`}>
                                        <Icon className="h-6 w-6 text-white" />
                                    </div>
                                </div>
                            </div>
                        );

                        return stat.href ? (
                            <Link key={index} href={stat.href} className="block">
                                {content}
                            </Link>
                        ) : (
                            <div key={index}>{content}</div>
                        );
                    })}
                </div>

                <div className="mt-8">
                    <h2 className="mb-4 text-2xl font-bold">Quick Actions</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <Link
                            href={adminRoutes.menuItems.index().url}
                            className="block rounded-lg border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:scale-105 dark:bg-gray-800"
                        >
                            <div className="flex items-center gap-4">
                                <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900">
                                    <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold">Menu Items</h3>
                                    <p className="text-sm text-gray-600">Kelola menu items</p>
                                </div>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <Link
                                    href={adminRoutes.menuItems.create().url}
                                    className="flex items-center gap-1 rounded-md bg-blue-50 px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <Plus className="h-4 w-4" />
                                    Tambah
                                </Link>
                                <Link
                                    href={adminRoutes.menuItems.index().url}
                                    className="flex items-center gap-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <Edit className="h-4 w-4" />
                                    Kelola
                                </Link>
                            </div>
                        </Link>

                        <Link
                            href={adminRoutes.testimonials.index().url}
                            className="block rounded-lg border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:scale-105 dark:bg-gray-800"
                        >
                            <div className="flex items-center gap-4">
                                <div className="rounded-full bg-yellow-100 p-3 dark:bg-yellow-900">
                                    <MessageSquare className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold">Testimonials</h3>
                                    <p className="text-sm text-gray-600">Kelola ulasan pelanggan</p>
                                </div>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <Link
                                    href={adminRoutes.testimonials.create().url}
                                    className="flex items-center gap-1 rounded-md bg-yellow-50 px-3 py-1.5 text-sm text-yellow-600 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <Plus className="h-4 w-4" />
                                    Tambah
                                </Link>
                                <Link
                                    href={adminRoutes.testimonials.index().url}
                                    className="flex items-center gap-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <Edit className="h-4 w-4" />
                                    Kelola
                                </Link>
                            </div>
                        </Link>

                        <Link
                            href={adminRoutes.landingContent.edit().url}
                            className="block rounded-lg border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:scale-105 dark:bg-gray-800"
                        >
                            <div className="flex items-center gap-4">
                                <div className="rounded-full bg-green-100 p-3 dark:bg-green-900">
                                    <Settings className="h-6 w-6 text-green-600 dark:text-green-400" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-semibold">Landing Content</h3>
                                    <p className="text-sm text-gray-600">Edit konten landing page</p>
                                </div>
                            </div>
                            <div className="mt-4">
                                <Link
                                    href={adminRoutes.landingContent.edit().url}
                                    className="flex items-center gap-1 rounded-md bg-green-50 px-3 py-1.5 text-sm text-green-600 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <Edit className="h-4 w-4" />
                                    Edit Content
                                </Link>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Analytics Section */}
                <div className="mt-8">
                    <h2 className="mb-4 text-2xl font-bold">Analytics</h2>

                    {/* Growth Stats */}
                    <div className="mb-6 grid gap-6 md:grid-cols-2">
                        <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Menu Items (Bulan Ini)</p>
                                    <p className="mt-2 text-3xl font-bold">{analyticsData.menuItemsCreatedThisMonth}</p>
                                    <div className="mt-2 flex items-center gap-2">
                                        <TrendingUp className={`h-4 w-4 ${menuItemsGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                                        <span className={`text-sm ${menuItemsGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                            {menuItemsGrowth >= 0 ? '+' : ''}{menuItemsGrowth.toFixed(1)}% dari bulan lalu
                                        </span>
                                    </div>
                                </div>
                                <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900">
                                    <Package className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Testimonials (Bulan Ini)</p>
                                    <p className="mt-2 text-3xl font-bold">{analyticsData.testimonialsCreatedThisMonth}</p>
                                    <div className="mt-2 flex items-center gap-2">
                                        <TrendingUp className={`h-4 w-4 ${testimonialsGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                                        <span className={`text-sm ${testimonialsGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                            {testimonialsGrowth >= 0 ? '+' : ''}{testimonialsGrowth.toFixed(1)}% dari bulan lalu
                                        </span>
                                    </div>
                                </div>
                                <div className="rounded-full bg-yellow-100 p-3 dark:bg-yellow-900">
                                    <MessageSquare className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Rating & Category Stats */}
                    <div className="mb-6 grid gap-6 md:grid-cols-2">
                        <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                            <div className="mb-4 flex items-center gap-2">
                                <Star className="h-5 w-5 text-yellow-500" />
                                <h3 className="text-lg font-semibold">Rating Rata-rata</h3>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold">{analyticsData.averageRating.toFixed(1)}</span>
                                <span className="text-gray-500">/ 5.0</span>
                            </div>
                            <div className="mt-4 space-y-2">
                                {analyticsData.testimonialsByRating.length > 0 ? (
                                    analyticsData.testimonialsByRating.map((item) => {
                                        const total = analyticsData.testimonialsByRating.reduce((sum, r) => sum + r.count, 0);
                                        return (
                                            <div key={item.rating} className="flex items-center gap-2">
                                                <div className="flex items-center gap-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            className={`h-3 w-3 ${i < item.rating
                                                                    ? 'fill-yellow-400 text-yellow-400'
                                                                    : 'text-gray-300'
                                                                }`}
                                                        />
                                                    ))}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                                                        <div
                                                            className="h-full bg-yellow-400"
                                                            style={{
                                                                width: `${total > 0 ? (item.count / total) * 100 : 0}%`,
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                                <span className="text-sm text-gray-600">{item.count}</span>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <p className="text-sm text-gray-500">Belum ada data rating</p>
                                )}
                            </div>
                        </div>

                        <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                            <div className="mb-4 flex items-center gap-2">
                                <BarChart3 className="h-5 w-5 text-blue-500" />
                                <h3 className="text-lg font-semibold">Menu Items by Category</h3>
                            </div>
                            <div className="space-y-3">
                                {analyticsData.menuItemsByCategory.length > 0 ? (
                                    analyticsData.menuItemsByCategory.map((item) => (
                                        <div key={item.category}>
                                            <div className="mb-1 flex items-center justify-between">
                                                <span className="text-sm font-medium">{item.category}</span>
                                                <span className="text-sm text-gray-600">{item.count} items</span>
                                            </div>
                                            <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                                                <div
                                                    className="h-full bg-blue-500"
                                                    style={{
                                                        width: `${stats.totalMenuItems > 0 ? (item.count / stats.totalMenuItems) * 100 : 0}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">Belum ada kategori</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                            <div className="mb-4 flex items-center gap-2">
                                <Clock className="h-5 w-5 text-green-500" />
                                <h3 className="text-lg font-semibold">Menu Items Terbaru</h3>
                            </div>
                            <div className="space-y-3">
                                {analyticsData.recentMenuItems.length > 0 ? (
                                    analyticsData.recentMenuItems.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={adminRoutes.menuItems.edit({ menu_item: item.id }).url}
                                            className="block rounded-md border p-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">{item.name}</p>
                                                    <p className="text-sm text-gray-600">{item.category}</p>
                                                </div>
                                                <div className="text-right">
                                                    <span
                                                        className={`rounded-full px-2 py-1 text-xs ${item.is_active
                                                                ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
                                                                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                                                            }`}
                                                    >
                                                        {item.is_active ? 'Aktif' : 'Nonaktif'}
                                                    </span>
                                                    <p className="mt-1 text-xs text-gray-500">{formatDate(item.created_at)}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">Belum ada menu items</p>
                                )}
                            </div>
                        </div>

                        <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                            <div className="mb-4 flex items-center gap-2">
                                <Clock className="h-5 w-5 text-yellow-500" />
                                <h3 className="text-lg font-semibold">Testimonials Terbaru</h3>
                            </div>
                            <div className="space-y-3">
                                {analyticsData.recentTestimonials.length > 0 ? (
                                    analyticsData.recentTestimonials.map((item) => (
                                        <Link
                                            key={item.id}
                                            href={adminRoutes.testimonials.edit({ testimonial: item.id }).url}
                                            className="block rounded-md border p-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">{item.name}</p>
                                                    <div className="flex items-center gap-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`h-3 w-3 ${i < item.rating
                                                                        ? 'fill-yellow-400 text-yellow-400'
                                                                        : 'text-gray-300'
                                                                    }`}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span
                                                        className={`rounded-full px-2 py-1 text-xs ${item.is_active
                                                                ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
                                                                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                                                            }`}
                                                    >
                                                        {item.is_active ? 'Aktif' : 'Nonaktif'}
                                                    </span>
                                                    <p className="mt-1 text-xs text-gray-500">{formatDate(item.created_at)}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">Belum ada testimonials</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <h2 className="mb-4 text-2xl font-bold">View Site</h2>
                    <Link
                        href="/"
                        target="_blank"
                        className="flex items-center gap-3 rounded-lg border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:scale-105 dark:bg-gray-800"
                    >
                        <div className="rounded-full bg-purple-100 p-3 dark:bg-purple-900">
                            <Home className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">Landing Page</h3>
                            <p className="text-sm text-gray-600">Lihat tampilan landing page</p>
                        </div>
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}

