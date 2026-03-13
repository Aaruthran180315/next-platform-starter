import Link from 'next/link';
import { categories, products, testimonials } from 'data/store';
import { CategoryCard } from 'components/category-card';
import { ProductCard } from 'components/product-card';
import { TestimonialCard } from 'components/testimonial-card';

const featuredProducts = products.filter((p) => p.badge).slice(0, 4);

export default function HomePage() {
    return (
        <div>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 text-8xl">🍎</div>
                    <div className="absolute top-20 right-20 text-7xl">🍋</div>
                    <div className="absolute bottom-10 left-1/4 text-9xl">🥭</div>
                    <div className="absolute bottom-20 right-10 text-6xl">🍇</div>
                    <div className="absolute top-1/2 left-1/2 text-8xl">🍊</div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
                    <div className="max-w-3xl">
                        <p className="text-accent-light font-semibold text-lg mb-4 tracking-wide uppercase">
                            Fresh From Farm to You
                        </p>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
                            The Freshest Fruits <br className="hidden sm:block" />
                            <span className="text-accent-light">&amp; So Much More</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
                            Pazhamudir Plus is your trusted neighbourhood store for hand-picked fruits,
                            farm-fresh vegetables, wholesome juices, and premium dry fruits.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/products" className="btn btn-lg bg-accent text-white hover:bg-accent/90 no-underline">
                                Explore Products
                            </Link>
                            <Link href="/about" className="btn btn-lg bg-white/15 text-white border-2 border-white/30 hover:bg-white/25 no-underline">
                                Our Story
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-primary-dark mb-4">What We Offer</h2>
                        <p className="text-text-light max-w-2xl mx-auto text-lg">
                            From orchard-fresh fruits to crunchy dry fruits, we bring you the finest
                            produce under one roof.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((category) => (
                            <CategoryCard key={category.id} category={category} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="section-padding bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
                        <div>
                            <h2 className="text-primary-dark mb-2">Featured Products</h2>
                            <p className="text-text-light text-lg">Our most popular picks this season</p>
                        </div>
                        <Link href="/products" className="btn btn-outline no-underline whitespace-nowrap">
                            View All Products
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-primary-dark mb-4">Why Choose Pazhamudir Plus?</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-6">
                            <div className="text-5xl mb-4">🌅</div>
                            <h3 className="text-lg font-bold mb-2">Daily Fresh Stock</h3>
                            <p className="text-text-light text-sm leading-relaxed">
                                We receive fresh deliveries every morning from local farms and mandis, so you always get the freshest produce.
                            </p>
                        </div>
                        <div className="text-center p-6">
                            <div className="text-5xl mb-4">💰</div>
                            <h3 className="text-lg font-bold mb-2">Fair Prices</h3>
                            <p className="text-text-light text-sm leading-relaxed">
                                We work directly with farmers and suppliers to bring you quality produce at honest, affordable prices.
                            </p>
                        </div>
                        <div className="text-center p-6">
                            <div className="text-5xl mb-4">🤝</div>
                            <h3 className="text-lg font-bold mb-2">Trusted Since 2010</h3>
                            <p className="text-text-light text-sm leading-relaxed">
                                Over a decade of serving our community with care, quality, and a genuine love for fresh produce.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding bg-primary-dark text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-white mb-4">What Our Customers Say</h2>
                        <p className="text-white/70 text-lg">Don&apos;t take our word for it</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimonials.map((testimonial, index) => (
                            <TestimonialCard key={index} testimonial={testimonial} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-gradient-to-r from-accent to-accent-light">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-white mb-4">Visit Us Today!</h2>
                    <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                        Step into Pazhamudir Plus and experience the freshest produce in Chennai.
                        Open 7 days a week for your convenience.
                    </p>
                    <Link href="/contact" className="btn btn-lg bg-white text-primary-dark hover:bg-white/90 no-underline">
                        Get Directions
                    </Link>
                </div>
            </section>
        </div>
    );
}
