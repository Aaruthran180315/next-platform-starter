export function TestimonialCard({ testimonial }) {
    return (
        <div className="bg-surface rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-accent-light text-lg">&#9733;</span>
                ))}
            </div>
            <p className="text-text-light italic mb-4 leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>
            <p className="font-semibold text-text">{testimonial.name}</p>
        </div>
    );
}
