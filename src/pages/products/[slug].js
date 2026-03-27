import { useState } from 'react';
import Link from 'next/link';
import SEO from '@/components/SEO';
import StarRating from '@/components/StarRating';
import { PRODUCTS, SITE_CONFIG } from '@/data/siteData';

const FAQ_DATA = [
  {
    q: "Why aren't you selling your connector on Odoo Store?",
    a: "For approximately two years, our connector has been available for purchase on the Odoo App Store. We proudly stand as the sole company offering a direct Odoo to Power BI connector. To safeguard our product from potential duplication, we have transitioned our sales operations to our dedicated website, techneith.com, effective January 1st, 2023.",
  },
  {
    q: 'I want a customized version of this connector. What should I do?',
    a: 'You can drop a mail at info@techneith.com',
  },
  {
    q: 'Does this connector support different versions of Odoo like 12.0, 13.0, 14.0, 15.0, 16.0, 17.0?',
    a: 'Absolutely, it works finely with all versions of Odoo such as 12.0, 13.0, 14.0, 15.0, 16.0, 17.0, 18.0, 19.0 and works on Odoo sh.',
  },
  {
    q: 'Is it compatible with Enterprise and Community?',
    a: 'Yes, the connector is compatible with both Odoo Enterprise and Community editions.',
  },
  {
    q: 'Does this connector work with Odoo.sh?',
    a: 'Yes, the connector works seamlessly with Odoo.sh hosting.',
  },
];

const CUSTOMER_LOGOS = Array.from({ length: 13 }, (_, i) => ({
  src: `/images/company/powerbi/${i + 1}.png`,
  alt: `Customer ${i + 1}`,
}));

const FEATURES = [
  'See all your Odoo Data in Microsoft Power BI',
  'Refresh in Just a Single Click',
  'Simplify the Data Exports',
  'Reach New Level with Dashboard Visualization',
];

const WHAT_YOU_GET = [
  { label: 'Live Demo - Techneith\'s connector', link: 'https://youtu.be/AJw4fMPk6Rs?si=t8qPwQTDbzlNd5zs', isLink: true },
  { label: 'Realtime Data Refresh' },
  { label: 'Odoo Expert help within 24 hrs' },
  { label: 'Flexible Data Table Selection' },
  { label: 'Secure Connection' },
];

export async function getStaticPaths() {
  const paths = PRODUCTS.map((p) => ({ params: { slug: p.slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) return { notFound: true };
  return { props: { product } };
}

export default function ProductDetailPage({ product }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `${SITE_CONFIG.url}${product.image}`,
    brand: { '@type': 'Brand', name: 'Techneith' },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.ratingCount,
    },
  };

  return (
    <>
      <SEO
        title={product.name}
        description={product.description}
        canonical={`/products/${product.slug}`}
        ogType="product"
        structuredData={structuredData}
      />

      {/* ===== HERO — dark gradient, two-column ===== */}
      <section id="hero">
        {/* Desktop hero */}
        <div className="hidden lg:block bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white pb-4 pt-20">
          <div className="mx-auto flex w-[85%] px-5 pt-5 xl:mt-10">
            {/* Left info */}
            <div className="mr-8 w-[60%] flex-grow">
              <h1 className="text-2xl font-bold md:text-4xl">{product.name}</h1>
              <h2 className="mb-3 mt-2 md:text-lg">{product.shortDescription}</h2>

              <div className="flex flex-col gap-2 text-sm">
                <h3><strong>Validity :</strong> {product.validity}</h3>
                <h3><strong>Users :</strong> {product.usersLimit}</h3>
                <div className="flex items-center flex-wrap gap-1">
                  <h3><strong>Available Versions :</strong></h3>
                  {product.versions.map((v) => (
                    <span key={v} className="text-sm bg-gray-100 text-black rounded-sm px-2 border font-medium">{v}</span>
                  ))}
                </div>
              </div>

              <div className="mb-3 mt-3 flex items-center gap-3">
                <StarRating rating={product.rating} count={product.ratingCount} size="md" />
                <span className="flex items-center gap-1 text-xs font-medium bg-gray-50 text-gray-800 rounded-sm border px-1.5 py-0.5">
                  <img src="/images/icons/users.png" alt="" className="w-3 h-3" />
                  {product.users} users
                </span>
              </div>

              <div className="my-2 flex flex-col gap-1 text-sm">
                <span>Product Copyright: <a href="/about-us" className="font-bold underline">Techneith</a></span>
                <span className="text-xs text-gray-400">Module Last updated {product.lastUpdated}</span>
              </div>
            </div>

            {/* Right — browser mockup with video */}
            <div className="relative w-[40%]" style={{ minWidth: 480 }}>
              <div className="sticky top-4 z-10">
                <BrowserMockup>
                  <video className="w-full h-full" autoPlay muted loop playsInline>
                    <source src="/images/power_bi_connector/powerbinew.mp4" type="video/mp4" />
                  </video>
                </BrowserMockup>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile hero */}
        <div className="block lg:hidden bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 pb-6 pt-10 text-white">
          <div className="mx-auto w-full max-w-3xl px-5">
            {/* Video */}
            <div className="border border-gray-200 rounded-b-sm overflow-hidden">
              <video className="w-full" autoPlay muted loop playsInline>
                <source src="/images/power_bi_connector/powerbinew.mp4" type="video/mp4" />
              </video>
            </div>

            <h2 className="mt-4 text-2xl font-bold">{product.name}</h2>
            <h2 className="mb-3 mt-2 text-sm">{product.shortDescription}</h2>

            <div className="flex flex-col gap-2 text-sm">
              <h3><strong>Validity :</strong> {product.validity}</h3>
              <h3><strong>Users :</strong> {product.usersLimit}</h3>
              <div className="flex items-center flex-wrap gap-1">
                <h3><strong>Available Versions :</strong></h3>
                {product.versions.map((v) => (
                  <span key={v} className="text-sm bg-gray-100 text-black rounded-sm px-2 border font-medium">{v}</span>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <StarRating rating={product.rating} count={product.ratingCount} size="md" />
              <span className="flex items-center gap-1 text-xs font-medium bg-gray-50 text-gray-800 rounded-sm border px-1.5 py-0.5">
                <img src="/images/icons/users.png" alt="" className="w-3 h-3" />
                {product.users} users
              </span>
            </div>

            {/* Mobile purchase card */}
            <MobilePurchaseCard product={product} />
          </div>
        </div>
      </section>

      {/* ===== MAIN CONTENT — left content + right sticky sidebar ===== */}
      <section>
        <div className="mx-auto flex w-[95%] sm:w-[85%] gap-8 px-5 pb-16">
          {/* LEFT — content */}
          <div className="flex-grow">
            {/* Quick Demo */}
            <div className="flex flex-col items-center justify-center">
              <h3 className="mt-6 py-2 text-2xl font-semibold text-center">
                Odoo-PowerBI Connector Quick Demo
              </h3>
              <div className="mt-5">
                <BrowserMockup className="sm:h-[285px] sm:w-[450px] lg:h-[380px] lg:w-[600px]">
                  <video className="w-full h-full" autoPlay muted loop playsInline loading="lazy">
                    <source src="/images/power_bi_connector/odoo-power-bi-short-video-compressed.mp4" type="video/mp4" />
                  </video>
                </BrowserMockup>
              </div>
            </div>

            {/* Features box */}
            <div className="mt-8 rounded-md border border-gray-200 p-4">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 xl:text-2xl">Features</h2>
              <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-1 gap-y-2">
                {FEATURES.map((f) => (
                  <li key={f} className="flex items-start space-x-2 mt-2">
                    <span className="inline-block text-green-800 text-2xl leading-none mt-0.5">✓</span>
                    <h4 className="font-semibold">{f}</h4>
                  </li>
                ))}
              </ul>
            </div>

            {/* Installation guide link */}
            <div className="mt-5 flex flex-col justify-center items-center py-3">
              <p className="text-center mb-2 font-semibold text-sm">
                Check installation guide for steps to setup the module
              </p>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="border border-indigo-400 flex items-center justify-center gap-2 rounded-md px-5 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 transition-colors"
                href="/resources/odoo-power-bi-connector-installation-guide/"
              >
                <img src="/images/icons/download.png" alt="" className="w-5 h-5" />
                Installation Guide
              </a>
            </div>

            {/* Long-form content */}
            <div className="mt-8">
              <h2 className="text-center mt-10 text-brand-navy text-3xl md:text-4xl font-bold">
                Odoo Power BI Direct Connector
              </h2>
              <div className="flex justify-center pt-3">
                <div className="bg-blue-500 rounded-full w-[60px] h-[5px]" />
              </div>

              <h2 className="text-center mt-10 text-brand-navy text-2xl md:text-3xl font-semibold">
                Improve Data Integration with Power BI Connector
              </h2>
              <p className="text-lg py-4 text-center max-w-3xl mx-auto">
                If you are looking to upscale your data reporting and analytics, then considering the best
                connectivity tool is no less than a saviour! We at Techneith offer a tool that builds a strong
                connection between your Odoo data and Microsoft Power BI. Further, it supports Odoo Sh as well.
              </p>

              {/* Highlights */}
              <div id="highlights">
                <h2 className="text-center mt-10 text-brand-navy text-2xl md:text-3xl font-semibold">
                  Odoo Data in Power BI Dashboards
                </h2>
                <div className="flex flex-col items-center pt-4">
                  <h3 className="py-2 font-semibold text-center text-xl">
                    Represent Odoo data with Microsoft Power BI<br />
                    This module works on <strong>Odoo Sh</strong> as well
                  </h3>
                  <img
                    loading="lazy"
                    className="my-5 inline-block w-full lg:w-[90%]"
                    src="/images/power_bi_connector/top3images2.png"
                    alt="Power BI Dashboards"
                  />
                </div>

                <div className="flex flex-col items-center justify-center">
                  <h3 className="mt-6 py-2 text-2xl font-semibold text-center">Time to Upload Data</h3>
                  <img
                    loading="lazy"
                    className="block w-[90%] sm:w-[80%] lg:w-[85%] h-auto"
                    src="/images/power_bi_connector/benchmark.jpeg"
                    alt="Time to load data benchmark"
                  />
                </div>
              </div>
            </div>

            {/* Full Demo */}
            <div className="mt-16" id="live_demo">
              <h2 className="text-center mt-10 text-brand-navy text-3xl font-bold">Full Demo</h2>
              <h3 className="text-xl lg:text-xl py-2 text-center">
                Live Demo to watch how to connect Odoo and Techneith Power BI Connector
              </h3>
              <div className="my-10 flex w-full items-center justify-center">
                <BrowserMockup className="sm:h-[285px] sm:w-[450px] lg:h-[380px] lg:w-[600px]">
                  <div className="relative flex justify-center items-center cursor-pointer w-full h-full bg-gray-100">
                    <img className="absolute w-[75px] h-[75px] z-10" src="/images/power_bi_connector/youtube-play-button.png" alt="Play" />
                    <img className="w-full h-full object-cover" src="/images/power_bi_connector/biconnectorillustration.jpeg" alt="Odoo Power BI Demo" />
                  </div>
                </BrowserMockup>
              </div>
            </div>
          </div>

          {/* RIGHT — sticky purchase sidebar (desktop only) */}
          <div className="relative hidden lg:block" style={{ flex: '0 0 35%', maxWidth: 400 }}>
            <div className="sticky top-20 z-10">
              <div className="rounded-b-lg bg-gray-50 shadow-2xl">
                <div className="px-5 pb-4 pt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xl pr-2 font-semibold">Only for</p>
                    <h2 className="text-3xl font-extrabold">
                      {product.price}$
                      <span className="px-2 text-gray-700 text-lg font-normal">{product.priceUnit}</span>
                    </h2>
                  </div>

                  <div className="flex flex-col gap-1 mt-2 items-end text-sm">
                    <label className="flex items-center gap-1 text-gray-600">
                      <input type="checkbox" defaultChecked readOnly /> Free Installation support
                    </label>
                    <a href={`/pricing/${product.slug}/`} className="text-gray-400 text-sm hover:underline">
                      Multiple pricing available
                    </a>
                  </div>

                  <div className="flex justify-center py-3">
                    <a
                      href={`/pricing/${product.slug}/`}
                      className="w-full rounded-lg text-center bg-indigo-600 px-4 py-2.5 text-base font-semibold text-white shadow hover:bg-indigo-700 transition-colors"
                    >
                      Purchase Now
                    </a>
                  </div>

                  <h2 className="py-2 text-lg font-bold">What you will get:</h2>
                  <ul className="space-y-2">
                    {WHAT_YOU_GET.map((item) => (
                      <li key={item.label} className="flex items-center space-x-2 text-sm">
                        <span className="text-green-700">✓</span>
                        {item.isLink ? (
                          <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.label}</a>
                        ) : (
                          <span>{item.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className="my-3 border-t border-gray-200" />

                  <p className="text-center text-sm font-bold text-gray-600 flex items-center justify-center gap-1">
                    <img src="/images/icons/lock.png" alt="" className="w-4 h-4" />
                    Secure Payment
                  </p>

                  <div className="flex justify-center gap-2 mt-2">
                    <img alt="Mastercard" src="/images/payments/mastercard.png" className="h-7 object-contain bg-gray-50 p-1 shadow-sm" />
                    <img alt="Stripe" src="/images/payments/stripe.png" className="h-7 object-contain bg-gray-50 p-1 shadow-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CUSTOMER LOGO SLIDER ===== */}
      <section id="slider" className="pb-8">
        <h2 className="text-center my-10 mt-20 text-brand-navy text-3xl md:text-4xl font-bold">
          Our Happy Customers
        </h2>
        <div className="overflow-hidden">
          <div className="flex animate-scroll gap-8 py-4" style={{ width: 'max-content' }}>
            {[...CUSTOMER_LOGOS, ...CUSTOMER_LOGOS].map((logo, i) => (
              <div key={i} className="flex-shrink-0 w-[150px] h-[80px] flex items-center justify-center">
                <img src={logo.src} alt={logo.alt} className="max-h-full max-w-full object-contain grayscale hover:grayscale-0 transition-all" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <style jsx>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 30s linear infinite;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>
      </section>

      {/* ===== FAQ ===== */}
      <section className="my-24 mx-auto px-6 xl:px-24 max-w-5xl">
        <div className="bg-gray-100 rounded-lg py-6">
          <h2 className="text-center my-10 text-brand-navy text-3xl md:text-4xl font-bold">
            Frequently Asked Questions
          </h2>
          <div className="w-4/5 m-auto">
            {FAQ_DATA.map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 text-center">
        <h2 className="text-2xl font-bold text-brand-navy mb-4">Have questions?</h2>
        <p className="text-gray-600 mb-6">Our team is ready to help you get started.</p>
        <Link href="/contact-us" className="btn-primary text-lg px-10 py-3">Contact Us</Link>
      </section>
    </>
  );
}

function BrowserMockup({ children, className = '' }) {
  return (
    <div className={`flex flex-col drop-shadow-xl ${className}`}>
      <div className="flex items-center rounded-t-md border w-full bg-white min-h-[20px] py-1.5 px-3">
        <div className="w-3 mr-2 h-3 rounded-full bg-red-500" />
        <div className="w-3 mr-2 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
      </div>
      <div className="border border-t-0 border-gray-200 relative h-full w-full rounded-b-sm overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function MobilePurchaseCard({ product }) {
  return (
    <div className="mt-4 px-2 pb-3">
      <div className="flex items-center justify-between pt-2">
        <p className="text-xl pr-2 font-semibold">Only for</p>
        <h2 className="text-3xl font-extrabold">
          {product.price}$
          <span className="px-2 text-gray-500 text-lg font-normal">{product.priceUnit}</span>
        </h2>
      </div>
      <div className="flex flex-col gap-1 items-end text-sm mt-1">
        <p className="text-gray-400">+ Free Installation support</p>
        <a href={`/pricing/${product.slug}/`} className="text-gray-400 hover:underline">Multiple pricing available</a>
      </div>
      <div className="flex justify-center py-3">
        <a
          href={`/pricing/${product.slug}/`}
          className="w-full rounded-lg text-center bg-indigo-600 px-4 py-2.5 text-base font-semibold text-white shadow hover:bg-indigo-700 transition-colors"
        >
          Purchase Now
        </a>
      </div>

      <h2 className="py-2 text-lg font-bold">What you will get:</h2>
      <ul className="space-y-2">
        {WHAT_YOU_GET.map((item) => (
          <li key={item.label} className="flex items-center space-x-2 text-sm">
            <span className="text-green-700">✓</span>
            {item.isLink ? (
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.label}</a>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ul>

      <div className="my-3 border-t border-gray-200" />
      <p className="text-center text-sm font-bold text-white flex items-center justify-center gap-1">
        <img src="/images/icons/lock.png" alt="" className="w-4 h-4 brightness-200" />
        Secure Payment
      </p>
      <div className="flex justify-center gap-2 mt-2">
        <img alt="Mastercard" src="/images/payments/mastercard.png" className="h-7 object-contain bg-gray-50 p-1 shadow-sm rounded" />
        <img alt="Stripe" src="/images/payments/stripe.png" className="h-7 object-contain bg-gray-50 p-1 shadow-sm rounded" />
      </div>
    </div>
  );
}

function FAQItem({ question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full flex items-center justify-between py-4 px-5 text-left text-lg font-bold hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <span className={`ml-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="py-4 px-5 text-base text-gray-700">
          {answer}
        </div>
      )}
    </div>
  );
}
