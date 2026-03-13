export const metadata = {
    title: 'About Us'
};

export default function AboutPage() {
    return (
        <div>
            {/* Page Header */}
            <section className="bg-gradient-to-br from-primary-dark to-primary text-white py-16 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-white mb-4">About Pazhamudir Plus</h1>
                    <p className="text-white/80 text-lg max-w-2xl">
                        More than just a fruit shop &mdash; we&apos;re a part of your family&apos;s daily life.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="section-padding">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="prose prose-lg max-w-none">
                        <div className="text-center mb-12">
                            <span className="text-6xl mb-4 block">🍊</span>
                        </div>

                        <h2 className="text-primary-dark text-center">Our Story</h2>
                        <p className="text-text-light leading-relaxed text-lg">
                            Pazhamudir Plus began in 2010 as a small fruit stall in the heart of Anna Nagar, Chennai.
                            Founded by a family passionate about fresh produce, the store started with a simple mission:
                            to bring the freshest, highest-quality fruits to the neighbourhood at fair prices.
                        </p>
                        <p className="text-text-light leading-relaxed text-lg">
                            Over the years, what started as a humble fruit shop grew into a beloved one-stop
                            destination for fruits, vegetables, freshly-squeezed juices, and premium dry fruits.
                            The name <em>&ldquo;Pazhamudir Plus&rdquo;</em> reflects this evolution &mdash;
                            <em>&ldquo;Pazham&rdquo;</em> meaning fruit in Tamil, and <em>&ldquo;Plus&rdquo;</em> symbolising
                            everything beyond.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12 text-center">
                            <div className="bg-white rounded-2xl p-6 shadow-sm">
                                <div className="text-4xl font-bold text-primary mb-1">15+</div>
                                <p className="text-text-light text-sm">Years of Service</p>
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-sm">
                                <div className="text-4xl font-bold text-primary mb-1">50+</div>
                                <p className="text-text-light text-sm">Varieties of Produce</p>
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-sm">
                                <div className="text-4xl font-bold text-primary mb-1">10K+</div>
                                <p className="text-text-light text-sm">Happy Customers</p>
                            </div>
                        </div>

                        <h2 className="text-primary-dark text-center">Our Values</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                                <h3 className="text-primary-dark mb-2">🌿 Freshness First</h3>
                                <p className="text-text-light text-sm leading-relaxed">
                                    We source produce from trusted local farms and mandis every single morning.
                                    If it&apos;s not fresh, it doesn&apos;t make it to our shelves.
                                </p>
                            </div>
                            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
                                <h3 className="text-primary-dark mb-2">🤲 Community Love</h3>
                                <p className="text-text-light text-sm leading-relaxed">
                                    We treat every customer like family. Our staff knows regulars by name,
                                    and we take pride in being part of the neighbourhood.
                                </p>
                            </div>
                            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                                <h3 className="text-primary-dark mb-2">💰 Honest Pricing</h3>
                                <p className="text-text-light text-sm leading-relaxed">
                                    No hidden charges, no inflated prices. We believe quality produce
                                    should be accessible to everyone.
                                </p>
                            </div>
                            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                                <h3 className="text-primary-dark mb-2">♻️ Sustainability</h3>
                                <p className="text-text-light text-sm leading-relaxed">
                                    We minimise waste by managing stock carefully, composting unsold produce,
                                    and encouraging customers to bring their own bags.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
