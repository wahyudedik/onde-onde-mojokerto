import { dashboard, login, register } from '@/routes';
import { useFlashMessages } from '@/hooks/use-flash-messages';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface MenuItem {
    id: number;
    name: string;
    description: string | null;
    price: number;
    image: string | null;
    category: string;
}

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

interface Testimonial {
    id: number;
    name: string;
    review: string;
    rating: number;
    avatar: string | null;
    source: string | null;
}

export default function Welcome({
    menuItems = [],
    landingContent,
    testimonials = [],
}: {
    menuItems?: MenuItem[];
    landingContent?: LandingContent;
    testimonials?: Testimonial[];
}) {
    const { auth } = usePage<SharedData>().props;
    useFlashMessages();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

    const siteUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const pageTitle = landingContent?.hero_title || 'Onde-Onde Panas Khas Mojokerto';
    const pageDescription = landingContent?.hero_subtitle || 'Rasakan kelezatan onde-onde panas yang menggugah selera';
    const heroImage = landingContent?.hero_image 
        ? (getImageUrl(landingContent.hero_image) || '')
        : 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1920&h=1080&fit=crop&q=80';
    const fullImageUrl = heroImage.startsWith('http') ? heroImage : `${siteUrl}${heroImage}`;

    return (
        <>
            <Head title={pageTitle}>
                {/* Meta Tags */}
                <meta name="description" content={pageDescription} />
                <meta name="keywords" content="onde-onde, onde-onde panas, mojokerto, makanan tradisional, jajanan pasar, onde-onde khas mojokerto" />
                <meta name="author" content="Onde-Onde Panas Khas Mojokerto" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href={siteUrl} />

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content={siteUrl} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:image" content={fullImageUrl} />
                <meta property="og:site_name" content="Onde-Onde Panas Khas Mojokerto" />
                <meta property="og:locale" content="id_ID" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:url" content={siteUrl} />
                <meta name="twitter:title" content={pageTitle} />
                <meta name="twitter:description" content={pageDescription} />
                <meta name="twitter:image" content={fullImageUrl} />

                {/* Additional Meta Tags */}
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta httpEquiv="Content-Language" content="id" />

                {/* Fonts */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&family=Open+Sans:wght@400;600;700&display=swap"
                    rel="stylesheet"
                />

                {/* Structured Data (JSON-LD) */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'Restaurant',
                            name: pageTitle,
                            description: pageDescription,
                            image: fullImageUrl,
                            address: {
                                '@type': 'PostalAddress',
                                streetAddress: landingContent?.contact_address || 'RT.02/RW.01, Kemantren',
                                addressLocality: 'Gedeg',
                                addressRegion: 'Jawa Timur',
                                postalCode: '61351',
                                addressCountry: 'ID',
                            },
                            telephone: landingContent?.contact_phone || '085607275718',
                            openingHoursSpecification: landingContent?.opening_hours
                                ? landingContent.opening_hours.split('\n').map((line: string) => {
                                    const match = line.match(/(\w+):\s*(\d{2}\.\d{2})\s*-\s*(\d{2}\.\d{2})/);
                                    if (match) {
                                        const dayMap: Record<string, string> = {
                                            'Senin': 'Mo',
                                            'Selasa': 'Tu',
                                            'Rabu': 'We',
                                            'Kamis': 'Th',
                                            'Jumat': 'Fr',
                                            'Sabtu': 'Sa',
                                            'Minggu': 'Su',
                                        };
                                        return {
                                            '@type': 'OpeningHoursSpecification',
                                            dayOfWeek: dayMap[match[1]] || match[1],
                                            opens: match[2].replace('.', ':'),
                                            closes: match[3].replace('.', ':'),
                                        };
                                    }
                                    return null;
                                }).filter(Boolean)
                                : undefined,
                            servesCuisine: 'Indonesian',
                            priceRange: '$$',
                            aggregateRating: testimonials.length > 0
                                ? {
                                      '@type': 'AggregateRating',
                                      ratingValue: (
                                          testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
                                      ).toFixed(1),
                                      reviewCount: testimonials.length,
                                  }
                                : undefined,
                        }),
                    }}
                />
            </Head>
            <div className="min-h-screen bg-white font-['Open_Sans',sans-serif]">
                {/* Header */}
                <header className="sticky top-0 z-50 bg-white shadow-md">
                    <div className="container mx-auto px-4 py-4">
                        <nav className="flex items-center justify-between">
                            <Link href="/" className="text-2xl font-bold font-['Dancing_Script',cursive] text-[#ffbe33]">
                                Onde-Onde Mojokerto
                            </Link>
                            
                            {/* Desktop Navigation */}
                            <div className="hidden md:flex items-center gap-4">
                                {auth.user ? (
                                    <>
                                        {auth.user.role === 'admin' && (
                                            <Link
                                                href={dashboard()}
                                                className="rounded-md bg-[#ffbe33] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ffc933] transition-colors"
                                            >
                                                Admin
                                            </Link>
                                        )}
                                        <Link
                                            href={dashboard()}
                                            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                                        >
                                            Dashboard
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href={login()}
                                            className="rounded-md border border-transparent px-4 py-2 text-sm font-semibold text-gray-700 hover:border-gray-300 transition-colors"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={register()}
                                            className="rounded-md bg-[#ffbe33] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ffc933] transition-colors"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
                                aria-label="Toggle menu"
                            >
                                {mobileMenuOpen ? (
                                    <X className="h-6 w-6" />
                                ) : (
                                    <Menu className="h-6 w-6" />
                                )}
                            </button>
                        </nav>

                        {/* Mobile Navigation */}
                        {mobileMenuOpen && (
                            <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
                                <div className="flex flex-col gap-2 pt-4">
                                    {auth.user ? (
                                        <>
                                            {auth.user.role === 'admin' && (
                                                <Link
                                                    href={dashboard()}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className="rounded-md bg-[#ffbe33] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ffc933] transition-colors text-center"
                                                >
                                                    Admin
                                                </Link>
                                            )}
                                            <Link
                                                href={dashboard()}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors text-center"
                                            >
                                                Dashboard
                                            </Link>
                                        </>
                                    ) : (
                                        <>
                                            <Link
                                                href={login()}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className="rounded-md border border-transparent px-4 py-2 text-sm font-semibold text-gray-700 hover:border-gray-300 transition-colors text-center"
                                            >
                                                Log in
                                            </Link>
                                            <Link
                                                href={register()}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className="rounded-md bg-[#ffbe33] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ffc933] transition-colors text-center"
                                            >
                                                Register
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </header>

                {/* Hero Section */}
                <section
                    className="relative min-h-[600px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: landingContent?.hero_image
                            ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${getImageUrl(landingContent.hero_image)})`
                            : 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1920&h=1080&fit=crop&q=80)',
                    }}
                >
                    <div className="container mx-auto px-4 text-center text-white">
                        <h1 className="mb-4 text-5xl font-bold font-['Dancing_Script',cursive] md:text-7xl">
                            {landingContent?.hero_title || 'Onde-Onde Panas Khas Mojokerto'}
                            </h1>
                        <p className="mb-8 text-xl md:text-2xl">
                            {landingContent?.hero_subtitle || 'Rasakan kelezatan onde-onde panas yang menggugah selera'}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <Link
                                href="#menu"
                                className="inline-block rounded-md bg-[#ffbe33] px-8 py-3 text-lg font-semibold text-white hover:bg-[#ffc933] transition-colors"
                            >
                                Lihat Menu
                            </Link>
                            {(() => {
                                const phone = landingContent?.contact_phone || '085607275718';
                                const whatsappUrl = `https://wa.me/62${phone.replace(/^0/, '').replace(/\D/g, '')}`;
                                return (
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-8 py-3 text-lg font-semibold text-white hover:bg-[#20BA5A] transition-colors"
                                    >
                                        <svg
                                            className="h-6 w-6"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.375a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                        </svg>
                                        Hubungi via WhatsApp
                                    </a>
                                );
                            })()}
                        </div>
                    </div>
                </section>

                {/* Menu Section */}
                <section id="menu" className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="mb-4 text-4xl font-bold font-['Dancing_Script',cursive] text-[#ffbe33]">
                                Menu Kami
                            </h2>
                            <p className="text-gray-600">
                                Pilihan onde-onde terbaik dengan cita rasa autentik
                            </p>
                        </div>
                        {menuItems.length > 0 ? (
                            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {menuItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="overflow-hidden rounded-lg bg-white shadow-lg transition-transform hover:scale-105"
                                    >
                                        {item.image ? (
                                            <img
                                                src={getImageUrl(item.image) || 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80'}
                                                alt={item.name}
                                                className="h-48 w-full object-cover"
                                            />
                                        ) : (
                                            <img
                                                src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80"
                                                alt={item.name}
                                                className="h-48 w-full object-cover opacity-80"
                                            />
                                        )}
                                        <div className="p-6">
                                            <h3 className="mb-2 text-xl font-bold font-['Dancing_Script',cursive] text-[#8B4513]">
                                                {item.name}
                                            </h3>
                                            {item.description && (
                                                <p className="mb-4 text-gray-600">{item.description}</p>
                                            )}
                                            <div className="flex items-center justify-between">
                                                <span className="text-2xl font-bold text-[#ffbe33]">
                                                    {formatPrice(item.price)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-500">Menu sedang dalam persiapan. Segera hadir!</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* About Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 items-center">
                            <div>
                                <img
                                    src={landingContent?.about_image 
                                        ? getImageUrl(landingContent.about_image) 
                                        : 'https://images.unsplash.com/photo-1556910103-2c0d0c0b4f8e?w=800&h=600&fit=crop&q=80'}
                                    alt="About"
                                    className="w-full rounded-lg shadow-lg"
                                />
                            </div>
                            <div>
                                <h2 className="mb-4 text-4xl font-bold font-['Dancing_Script',cursive] text-[#ffbe33]">
                                    {landingContent?.about_title || 'Tentang Kami'}
                                </h2>
                                <p className="mb-6 text-gray-600 leading-relaxed">
                                    {landingContent?.about_description ||
                                        'Kami menghadirkan onde-onde panas khas Mojokerto dengan cita rasa autentik yang telah diwariskan turun temurun. Setiap gigitan membawa kenangan akan kelezatan tradisional yang tak terlupakan.'}
                                </p>
                                <Link
                                    href="#contact"
                                    className="inline-block rounded-md bg-[#8B4513] px-6 py-3 text-white font-semibold hover:bg-[#A0522D] transition-colors"
                                >
                                    Hubungi Kami
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                {testimonials.length > 0 && (
                    <section className="py-20 bg-gray-50">
                        <div className="container mx-auto px-4">
                            <div className="text-center mb-12">
                                <h2 className="mb-4 text-4xl font-bold font-['Dancing_Script',cursive] text-[#ffbe33]">
                                    Ulasan Pelanggan
                                </h2>
                                <p className="text-gray-600">
                                    Apa kata pelanggan tentang onde-onde kami
                                </p>
                            </div>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {testimonials.map((testimonial) => (
                                    <div
                                        key={testimonial.id}
                                        className="rounded-lg border bg-white p-6 shadow-lg"
                                    >
                                        <div className="mb-4 flex items-center gap-3">
                                            {testimonial.avatar ? (
                                                <img
                                                    src={getImageUrl(testimonial.avatar) || ''}
                                                    alt={testimonial.name}
                                                    className="h-12 w-12 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ffbe33] text-white font-bold">
                                                    {testimonial.name.charAt(0).toUpperCase()}
                                                </div>
                                            )}
                                            <div>
                                                <h3 className="font-bold text-[#8B4513]">{testimonial.name}</h3>
                                                <div className="flex items-center gap-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <svg
                                                            key={i}
                                                            className={`h-4 w-4 ${i < testimonial.rating
                                                                ? 'text-yellow-400 fill-yellow-400'
                                                                : 'text-gray-300'
                                                                }`}
                                                            fill="currentColor"
                                                            viewBox="0 0 20 20"
                                                        >
                                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-gray-600 italic">"{testimonial.review}"</p>
                                        {testimonial.source && (
                                            <p className="mt-2 text-xs text-gray-400">
                                                Sumber: {testimonial.source === 'google_maps' ? 'Google Maps' : testimonial.source}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Contact Section */}
                <section id="contact" className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="mb-4 text-4xl font-bold font-['Dancing_Script',cursive] text-[#ffbe33]">
                                Hubungi Kami
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                            <div>
                                <div className="mb-6">
                                    <h3 className="mb-2 text-xl font-bold text-[#8B4513]">Alamat</h3>
                                    <p className="text-gray-600">
                                        {landingContent?.contact_address || 'RT.02/RW.01, Kemantren, Kec. Gedeg, Kabupaten Mojokerto, Jawa Timur 61351'}
                                    </p>
                                </div>
                                <div className="mb-6">
                                    <h3 className="mb-2 text-xl font-bold text-[#8B4513]">Telepon / WhatsApp</h3>
                                    {(() => {
                                        const phone = landingContent?.contact_phone || '085607275718';
                                        const whatsappUrl = `https://wa.me/62${phone.replace(/^0/, '').replace(/\D/g, '')}`;
                                        return (
                                            <a
                                                href={whatsappUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold transition-colors"
                                            >
                                                <svg
                                                    className="h-5 w-5"
                                                    fill="currentColor"
                                                    viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.375a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                                </svg>
                                                {phone}
                                            </a>
                                        );
                                    })()}
                                </div>
                                <div className="mb-6">
                                    <h3 className="mb-2 text-xl font-bold text-[#8B4513]">Email</h3>
                                    <p className="text-gray-600">
                                        {landingContent?.contact_email || 'info@ondeonde.com'}
                                    </p>
                                </div>
                                <div>
                                    <h3 className="mb-2 text-xl font-bold text-[#8B4513]">Jam Buka</h3>
                                    <div className="text-gray-600 space-y-1">
                                        {landingContent?.opening_hours ? (
                                            landingContent.opening_hours.split('\n').map((schedule, index) => (
                                                <p key={index}>{schedule}</p>
                                            ))
                                        ) : (
                                            <>
                                                <p>Senin: 07.00 - 16.00 WIB</p>
                                                <p>Selasa: 07.00 - 16.00 WIB</p>
                                                <p>Rabu: 07.00 - 17.00 WIB</p>
                                                <p>Kamis: 07.00 - 16.00 WIB</p>
                                                <p>Jumat: 07.00 - 16.00 WIB</p>
                                                <p>Sabtu: 07.00 - 16.00 WIB</p>
                                                <p>Minggu: 07.00 - 16.00 WIB</p>
                                            </>
                                        )}
                                    </div>
                                </div>
                                {landingContent?.gofood_url && (
                                    <div className="mb-6">
                                        <h3 className="mb-2 text-xl font-bold text-[#8B4513]">Pesan via GoFood</h3>
                                        <a
                                            href={landingContent.gofood_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-md bg-[#00AA13] px-6 py-3 text-white font-semibold hover:bg-[#008A10] transition-colors"
                                        >
                                            <svg
                                                className="h-6 w-6"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                            </svg>
                                            Pesan di GoFood
                                        </a>
                                    </div>
                                )}
                            </div>
                            <div>
                                {landingContent?.map_url ? (
                                    <iframe
                                        src={landingContent.map_url}
                                        width="100%"
                                        height="400"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="rounded-lg"
                                    />
                                ) : (
                                    <div className="h-[400px] flex items-center justify-center bg-gray-200 rounded-lg">
                                        <p className="text-gray-500">Peta lokasi akan ditampilkan di sini</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-[#8B4513] py-8 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <p className="mb-2 font-['Dancing_Script',cursive] text-2xl font-bold">
                            Onde-Onde Panas Khas Mojokerto
                        </p>
                        <p className="text-sm">
                            &copy; {new Date().getFullYear()} All Rights Reserved
                        </p>
                </div>
                </footer>
            </div>
        </>
    );
}
