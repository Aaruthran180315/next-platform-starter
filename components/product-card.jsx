export function ProductCard({ product }) {
    return (
        <div className="product-card group">
            <div className="relative bg-gradient-to-br from-primary/5 to-accent-light/10 p-6 flex items-center justify-center h-40">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {product.emoji}
                </span>
                {product.badge && (
                    <span className="absolute top-3 right-3 bg-accent text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                        {product.badge}
                    </span>
                )}
            </div>
            <div className="p-5">
                <h3 className="text-lg font-semibold text-text mb-1">{product.name}</h3>
                <p className="text-sm text-text-light mb-3 line-clamp-2">{product.description}</p>
                <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-primary">&#8377;{product.price}</span>
                    <span className="text-sm text-text-light">/ {product.unit}</span>
                </div>
            </div>
        </div>
    );
}
