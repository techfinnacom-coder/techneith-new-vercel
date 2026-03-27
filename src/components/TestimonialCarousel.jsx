import { useState, useEffect } from 'react';

export default function TestimonialCarousel({ testimonials }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const t = testimonials[current];

  return (
    <div className="relative w-full max-w-4xl mx-auto text-center px-4">
      <div className="min-h-[250px] flex flex-col items-center justify-center">
        <div className="mb-6 h-[100px] flex items-center justify-center">
          <img
            src={t.logo}
            alt={t.company}
            className="max-w-[120px] lg:max-w-[150px] max-h-[80px] object-contain"
            loading="lazy"
          />
        </div>
        <blockquote className="text-base md:text-lg italic text-gray-700 max-w-3xl leading-relaxed">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <p className="text-gray-500 mt-4 font-medium">— {t.author}{t.company && `, ${t.company}`}</p>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-brand-navy w-6' : 'bg-gray-300'}`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
