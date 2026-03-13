import Link from 'next/link';

const navItems = [
    { linkText: 'Home', href: '/' },
    { linkText: 'Products', href: '/products' },
    { linkText: 'About', href: '/about' },
    { linkText: 'Contact', href: '/contact' }
];

export function Header() {
    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-primary/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 sm:h-20">
                    <Link href="/" className="nav-link flex items-center gap-2 no-underline">
                        <span className="text-2xl sm:text-3xl">🍊</span>
                        <span className="font-display text-xl sm:text-2xl font-bold text-primary-dark">
                            Pazhamudir <span className="text-accent">Plus</span>
                        </span>
                    </Link>
                    <ul className="flex items-center gap-1 sm:gap-2">
                        {navItems.map((item, index) => (
                            <li key={index}>
                                <Link
                                    href={item.href}
                                    className="nav-link no-underline px-2 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base font-medium text-text-light hover:text-primary transition-colors rounded-lg hover:bg-primary/5"
                                >
                                    {item.linkText}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
