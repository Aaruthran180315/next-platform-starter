import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-primary-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">🍊</span>
                            <span className="font-display text-xl font-bold">
                                Pazhamudir <span className="text-accent-light">Plus</span>
                            </span>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed">
                            Your trusted neighbourhood store for the freshest fruits, vegetables, juices,
                            and dry fruits. Serving quality produce with a smile since 2010.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-display font-bold text-lg mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/" className="text-white/70 hover:text-accent-light transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-white/70 hover:text-accent-light transition-colors">
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-white/70 hover:text-accent-light transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-white/70 hover:text-accent-light transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-display font-bold text-lg mb-4">Store Hours</h4>
                        <ul className="space-y-2 text-sm text-white/70">
                            <li className="flex justify-between">
                                <span>Monday - Saturday</span>
                                <span>7:00 AM - 9:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sunday</span>
                                <span>8:00 AM - 8:00 PM</span>
                            </li>
                        </ul>
                        <div className="mt-4 pt-4 border-t border-white/20">
                            <p className="text-sm text-white/70">
                                123 Anna Nagar Main Road<br />
                                Chennai, Tamil Nadu 600040
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mt-10 pt-6 border-t border-white/20 text-center text-sm text-white/50">
                    <p>&copy; {new Date().getFullYear()} Pazhamudir Plus. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
