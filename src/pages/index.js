import { useState, useEffect } from 'react';
import Link from 'next/link';
import SEO from '@/components/SEO';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import ServiceCard from '@/components/ServiceCard';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import StarRating from '@/components/StarRating';
import { PRODUCTS, SERVICES, TESTIMONIALS, TRUSTED_COMPANIES, SITE_CONFIG } from '@/data/siteData';

const heroSlides = [
  {
    title: 'Connect Odoo with Microsoft Power BI',
    product: 'Odoo Power BI Connector',
    desc: 'Have readily available data in Highly Dynamic Dashboards',
    rating: 5,
    ratingCount: 97,
    image: '/images/hero/one-click-setup.png',
  },
  {
    title: 'Connect Odoo with Tableau',
    product: 'Odoo Tableau Connector',
    desc: 'Visualize your Odoo data with powerful Tableau dashboards',
    rating: 4.8,
    ratingCount: 114,
    image: '/images/hero/tableau-setup.png',
  },
  {
    title: 'React with Odoo',
    product: 'Odoo React Modules',
    desc: 'Build modern cross-platform applications with React and Odoo',
    rating: 4.9,
    ratingCount: 45,
    image: '/images/hero/react-odoo.png',
  },
];

const typewriterTexts = [
  'Direct Connection !',
  'Realtime Data Refresh !',
  'Flexible Data Table Selection !',
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [typeText, setTypeText] = useState('');
  const [typeIndex, setTypeIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  // Hero slide rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const timer = setInterval(() => {
      const currentString = typewriterTexts[typeIndex];
      if (isTyping) {
        if (charIndex < currentString.length) {
          setTypeText(currentString.substring(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        } else {
          setIsTyping(false);
        }
      } else {
        if (charIndex > 0) {
          setTypeText(currentString.substring(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        } else {
          setIsTyping(true);
          setTypeIndex((i) => (i + 1) % typewriterTexts.length);
        }
      }
    }, 100);
    return () => clearInterval(timer);
  }, [typeIndex, charIndex, isTyping]);

  const slide = heroSlides[currentSlide];
  const bestSeller = PRODUCTS.find((p) => p.isBestSeller);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Techneith',
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/techneith-logo.png`,
    contactPoint: { '@type': 'ContactPoint', email: SITE_CONFIG.email, contactType: 'customer service' },
    sameAs: Object.values(SITE_CONFIG.social),
  };

  return (
    <>
      <SEO
        title="Odoo Development Company in Toronto, Canada"
        description={SITE_CONFIG.description}
        canonical="/"
        structuredData={structuredData}
      />

      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-[#4c4c4c] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/dotted.png" alt="" className="absolute top-0 left-0 w-64 opacity-30" aria-hidden="true" />
          <img src="/images/dotted.png" alt="" className="absolute bottom-0 right-0 w-64 opacity-30 rotate-180" aria-hidden="true" />
        </div>

        <div className="relative max-w-inner-content mx-auto min-h-[500px] md:min-h-[600px] lg:min-h-[650px] flex flex-col md:flex-row items-center px-6 md:px-12 lg:px-20 py-16">
          {/* Left content */}
          <div className="w-full md:w-1/2 z-10 mb-10 md:mb-0">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-display leading-tight">
              {slide.title}
            </h1>

            <div className="mt-6 bg-brand-navy/80 backdrop-blur-sm rounded-xl p-5 max-w-md">
              <h2 className="text-white text-xl font-semibold">{slide.product}</h2>
              <p className="text-white/70 text-sm mt-1">{slide.desc}</p>
              <div className="mt-3">
                <StarRating rating={slide.rating} count={slide.ratingCount} size="md" />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 items-center">
              <Link href="/products/odoo-power-bi-direct-connector" className="btn-primary text-lg px-8 py-3">
                Buy Now
              </Link>
              <span className="text-white/70 text-sm">Starting from only $499/yearly.</span>
            </div>

            <div className="mt-4 h-8">
              <span className="text-brand-green font-semibold typewriter-cursor">{typeText}</span>
            </div>
          </div>

          {/* Right image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src={slide.image}
              alt={slide.title}
              className="max-w-md w-full h-auto drop-shadow-2xl transition-opacity duration-500"
              loading="eager"
            />
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${i === currentSlide ? 'bg-white w-8' : 'bg-white/40'}`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ===== CATEGORY CARDS ===== */}
      <section className="relative -mt-12 z-20 hidden md:block">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-3 gap-4">
            {[
              { title: 'Odoo Connectors', desc: 'Direct connection with Odoo. Secure and fast data transfer.', gradient: 'gradient-card-1', icon: '/images/icons/connector.png' },
              { title: 'Odoo Dashboards', desc: 'Power BI Dashboards for interactive UI and data analytics.', gradient: 'gradient-card-2', icon: '/images/icons/dashboard.png' },
              { title: 'Odoo React Modules', desc: 'The best company to create cross platform Odoo applications.', gradient: 'gradient-card-3', icon: '/images/icons/react.png' },
            ].map((card) => (
              <div key={card.title} className={`${card.gradient} rounded-xl p-6 text-white card-hover cursor-pointer`}>
                <div className="flex items-center gap-3 mb-2">
                  <img src={card.icon} alt="" className="w-8 h-8" />
                  <h2 className="text-lg font-semibold">{card.title}</h2>
                </div>
                <p className="text-sm text-white/70">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BEST SELLER ===== */}
      {bestSeller && (
        <section className="py-20 md:py-28">
          <div className="max-w-inner-content mx-auto px-6 lg:px-20">
            <SectionHeading title="Best Seller" />

            <div className="mt-12 flex flex-col lg:flex-row items-center gap-10">
              {/* Product image mockup */}
              <div className="w-full lg:w-1/2">
                <div className="bg-gray-100 rounded-2xl p-8 shadow-lg">
                  <div className="bg-gray-800 rounded-t-lg p-2 flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="bg-white p-8 rounded-b-lg flex items-center justify-center min-h-[300px]">
                    <img src={bestSeller.image} alt={bestSeller.name} className="max-h-[250px] object-contain" />
                  </div>
                </div>
              </div>

              {/* Product info */}
              <div className="w-full lg:w-1/2">
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                  <div className="h-1 w-32 bg-brand-blue rounded-full mb-6" />
                  <p className="text-lg">
                    Build <strong>Interactive Dashboards</strong> with <strong>Odoo Data</strong>
                  </p>

                  <div className="flex items-center gap-4 mt-4">
                    <StarRating rating={bestSeller.rating} count={bestSeller.ratingCount} size="md" />
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <img src="/images/icons/users.png" alt="" className="w-4 h-4" />
                      {bestSeller.users} users
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {bestSeller.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-gray-700">
                        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue text-xs">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link href={`/products/${bestSeller.slug}`} className="btn-primary mt-8 inline-block">
                    Buy Now
                  </Link>
                  <p className="text-sm text-gray-500 mt-2">Starting from only ${bestSeller.price}/yearly.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== TRUSTED BY ===== */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-inner-content mx-auto px-6">
          <p className="text-center text-sm text-gray-500 font-medium uppercase tracking-wider mb-8">Trusted by</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
            {TRUSTED_COMPANIES.map((c) => (
              <img key={c.name} src={c.logo} alt={c.name} className="h-10 md:h-14 object-contain grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* ===== POWER BI DASHBOARDS ===== */}
      <section className="py-20 md:py-28">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20 relative">
          <SectionHeading
            title="Power BI Dashboards"
            subtitle="Techneith specializes in developing custom Power BI dashboards suited to your organization's specific goals, delivering vital information and revitalizing your business strategy."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Plug 'n' Play", desc: 'Integrate ODOO data automatically through our Power-BI dashboard and see various key trends through our Unique KPIs.', icon: '/images/icons/plug-play.png' },
              { title: 'Real-time Updates', desc: "No need to integrate new data again & again, just press the refresh button — voila!", icon: '/images/icons/realtime.png' },
              { title: 'Cost-effective', desc: "Techneith's dashboards are cost effective when compared with other organization's selling dashboards.", icon: '/images/icons/cost.png' },
            ].map((f) => (
              <div key={f.title} className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16">
                  <img src={f.icon} alt={f.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-10">
            <Link href="/contact-us" className="btn-outline flex items-center gap-2">
              <img src="/images/icons/chat.png" alt="" className="w-6 h-6" />
              Chat with our experts
            </Link>
          </div>
        </div>
      </section>

      {/* ===== OUR SERVICES SUMMARY ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <SectionHeading title="Our Services" subtitle="Comprehensive Odoo development and IT solutions." />
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {SERVICES.slice(0, 5).map((s) => (
              <Link key={s.title} href="/odoo-services" className="bg-white rounded-xl p-5 text-center shadow-sm card-hover">
                <div className="w-14 h-14 mx-auto mb-3">
                  <img src={s.image} alt={s.title} className="w-full h-full object-contain" loading="lazy" />
                </div>
                <h3 className="text-sm font-semibold text-brand-navy">{s.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ODOO PRODUCTS ===== */}
      <section className="py-20 md:py-28">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
            <div>
              <h2 className="section-heading text-left">Odoo Products</h2>
              <p className="text-gray-600 mt-2">Engage with powerful, fast and efficient products based on Odoo.</p>
            </div>
            <Link href="/products" className="btn-primary whitespace-nowrap">All Products →</Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-inner-content mx-auto px-6">
          <SectionHeading title="Testimonials" subtitle="We have had many satisfied customers throughout the years." />
          <div className="mt-12">
            <TestimonialCarousel testimonials={TESTIMONIALS} />
          </div>
        </div>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section className="py-20">
        <div className="max-w-inner-content mx-auto px-6 text-center">
          <SectionHeading
            title="Reach Out to Us"
            subtitle="Want to book a personal advice session? Contact our experts with your project requirements."
          />
          <div className="mt-8">
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-lg text-brand-teal hover:underline font-medium">
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
