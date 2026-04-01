import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    image: "/images/client-logos/buck_gardner.jpeg",
    alt: "Buck Gardner",
    text: "I purchased this product 6 months ago. The product works flawlessly. However, I was more impressed with Nikhil and his team. They helped us design PowerBI dashboards that have streamlined our business. They are very talented, knowledgeable, hardworking, and responsive. 10/10 recommend!",
    name: "- John",
  },
  {
    image: "/images/client-logos/3-hexabt.png",
    alt: "Hexabt",
    text: "He is very knowledgeable resource in Odoo and Accounting. He could train us very well and answer all our doubts. Very professional resource... Highly recommended...",
    name: "- Shiyas",
  },
  {
    image: "/images/client-logos/9-agile-value-chain.png",
    alt: "Agile Value Chain",
    text: "Good work! They have very good understanding about Odoo and worked professionally in this project.",
    name: "- Abir",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section id="clients" className="flex items-center justify-center w-full">
      <div className="flex flex-col pt-16 gap-3 md:pt-28 items-center px-5 xl:px-5 lg:px-10 md:px-20 sm:px-14 relative h-full w-full max-w-inner-content">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1a3454] font-bold text-center">
          Testimonials
        </h2>
        <h3 className="text-center">
          We have had many satisfied customers throughout the years.
        </h3>

        <div className="relative w-full mt-5 overflow-hidden" style={{ minHeight: "350px" }}>

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="absolute inset-0 w-full transition-opacity duration-700 ease-in-out"
              style={{
                opacity: index === current ? 1 : 0,
                pointerEvents: index === current ? "auto" : "none",
              }}
            >
              <div className="flex flex-col items-center text-center w-full">
                <div className="mt-4 mb-2 flex justify-center items-center" style={{ minHeight: "150px" }}>
                  <img
                    loading="lazy"
                    src={item.image}
                    className="max-w-[100px] sm:max-w-[100px] lg:max-w-[150px] xl:max-w-[160px] mb-1"
                    alt={item.alt}
                    style={{ height: "fit-content" }}
                  />
                </div>
                <p className="text-base md:text-xl italic mx-auto text-gray-700 max-w-4xl">
                  &quot;{item.text}&quot;
                </p>
                <p className="text-gray-500 mt-5">{item.name}</p>
              </div>
            </div>
          ))}

          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="absolute top-0 bottom-0 left-0 z-10 flex w-[15%] items-center justify-center border-0 bg-transparent p-0 text-center opacity-50 hover:opacity-90 transition-opacity duration-150"
            type="button"
          >
            <span className="inline-block h-8 w-8">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6" style={{ color: "black" }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </span>
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="absolute top-0 bottom-0 right-0 z-10 flex w-[15%] items-center justify-center border-0 bg-transparent p-0 text-center opacity-50 hover:opacity-90 transition-opacity duration-150"
            type="button"
          >
            <span className="inline-block h-8 w-8">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6" style={{ color: "black" }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </span>
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4 absolute bottom-0 left-0 right-0">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === current ? "bg-[#1a3454]" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}