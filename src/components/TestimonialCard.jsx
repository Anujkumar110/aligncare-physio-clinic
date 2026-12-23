import { Star } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="card">
      <div className="stars" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Star key={index} size={16} fill="#f59e0b" />
        ))}
      </div>
      <p className="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="testimonial-author">
        <strong>{testimonial.name}</strong>
        <span>{testimonial.condition}</span>
      </div>
    </article>
  );
}
