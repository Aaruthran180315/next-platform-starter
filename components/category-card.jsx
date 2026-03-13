export function CategoryCard({ category }) {
    return (
        <div className={`rounded-2xl border ${category.borderColor} ${category.color} p-6 sm:p-8 hover:shadow-md transition-all duration-300`}>
            <span className="text-4xl sm:text-5xl mb-4 block">{category.emoji}</span>
            <h3 className="text-xl font-bold text-text mb-2">{category.name}</h3>
            <p className="text-sm text-text-light leading-relaxed">{category.description}</p>
        </div>
    );
}
