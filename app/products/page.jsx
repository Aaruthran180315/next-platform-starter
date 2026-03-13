import { products, categories } from 'data/store';
import { ProductCard } from 'components/product-card';

export const metadata = {
    title: 'Products'
};

export default function ProductsPage() {
    return (
        <div>
            {/* Page Header */}
            <section className="bg-gradient-to-br from-primary-dark to-primary text-white py-16 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-white mb-4">Our Products</h1>
                    <p className="text-white/80 text-lg max-w-2xl">
                        Browse our complete selection of fresh fruits, vegetables, juices, and dry fruits.
                        All prices are per the listed unit.
                    </p>
                </div>
            </section>

            {/* Products by Category */}
            {categories.map((category) => {
                const categoryProducts = products.filter((p) => p.category === category.id);
                return (
                    <section key={category.id} id={category.id} className="section-padding even:bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex items-center gap-3 mb-8">
                                <span className="text-4xl">{category.emoji}</span>
                                <div>
                                    <h2 className="text-primary-dark">{category.name}</h2>
                                    <p className="text-text-light">{category.description}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {categoryProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
