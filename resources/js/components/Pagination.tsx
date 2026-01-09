import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationProps {
    links: PaginationLink[];
}

export default function Pagination({ links }: PaginationProps) {
    if (links.length <= 3) {
        return null; // Don't show pagination if there's only one page
    }

    return (
        <div className="flex items-center justify-center gap-2">
            {links.map((link, index) => {
                if (index === 0) {
                    // Previous button
                    return (
                        <Link
                            key="prev"
                            href={link.url || '#'}
                            className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium ${
                                link.url
                                    ? 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                                    : 'cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-600'
                            }`}
                        >
                            <ChevronLeft className="h-4 w-4" />
                            Previous
                        </Link>
                    );
                }

                if (index === links.length - 1) {
                    // Next button
                    return (
                        <Link
                            key="next"
                            href={link.url || '#'}
                            className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium ${
                                link.url
                                    ? 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                                    : 'cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-600'
                            }`}
                        >
                            Next
                            <ChevronRight className="h-4 w-4" />
                        </Link>
                    );
                }

                // Page numbers
                if (link.label === '...') {
                    return (
                        <span key={index} className="px-3 py-2 text-sm text-gray-500">
                            ...
                        </span>
                    );
                }

                return (
                    <Link
                        key={index}
                        href={link.url || '#'}
                        className={`rounded-md px-3 py-2 text-sm font-medium ${
                            link.active
                                ? 'bg-[#ffbe33] text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                        }`}
                    >
                        {link.label}
                    </Link>
                );
            })}
        </div>
    );
}

