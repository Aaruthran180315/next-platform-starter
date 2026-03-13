export const metadata = {
    title: 'Contact Us'
};

export default function ContactPage() {
    return (
        <div>
            {/* Page Header */}
            <section className="bg-gradient-to-br from-primary-dark to-primary text-white py-16 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-white mb-4">Contact Us</h1>
                    <p className="text-white/80 text-lg max-w-2xl">
                        We&apos;d love to hear from you. Visit us in store or get in touch.
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div>
                            <h2 className="text-primary-dark mb-8">Get in Touch</h2>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                        <span className="text-2xl">📍</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-text mb-1">Visit Us</h3>
                                        <p className="text-text-light">
                                            123 Anna Nagar Main Road<br />
                                            Near Tower Park<br />
                                            Chennai, Tamil Nadu 600040
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                        <span className="text-2xl">📞</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-text mb-1">Call Us</h3>
                                        <p className="text-text-light">
                                            +91 44 2345 6789<br />
                                            +91 98765 43210
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                        <span className="text-2xl">🕐</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-text mb-1">Store Hours</h3>
                                        <div className="text-text-light space-y-1">
                                            <div className="flex justify-between gap-8">
                                                <span>Monday - Saturday</span>
                                                <span className="font-medium">7:00 AM - 9:00 PM</span>
                                            </div>
                                            <div className="flex justify-between gap-8">
                                                <span>Sunday</span>
                                                <span className="font-medium">8:00 AM - 8:00 PM</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                                        <span className="text-2xl">✉️</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-text mb-1">Email</h3>
                                        <p className="text-text-light">
                                            hello@pazhamudirplus.com
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <h2 className="text-primary-dark mb-8">Send a Message</h2>
                            <form name="contact" method="POST" data-netlify="true" className="space-y-5">
                                <input type="hidden" name="form-name" value="contact" />
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-text mb-1.5">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="e.g. Priya"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-text mb-1.5">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="priya@example.com"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-text mb-1.5">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-text mb-1.5">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="4"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                                        placeholder="Tell us what you'd like..."
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary btn-lg w-full">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
