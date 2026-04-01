import { useState } from "react";
import Link from "next/link";
import SEO from "@/components/SEO";

const StarRating = ({ rating, count }) => (
  <div className="flex items-center gap-2">
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <span className="text-sm opacity-80">{rating} ({count})</span>
  </div>
);

function BrowserMockup({ children, className = "" }) {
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
        <span className={`ml-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="py-4 px-5 text-base text-gray-700">{answer}</div>
      )}
    </div>
  );
}

export default function OdooPowerBIDirectConnector() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Odoo Power BI Direct Connector",
    description: "Have readily available data in Highly Dynamic Dashboards. Connect Odoo with Microsoft Power BI in one click with real-time data refresh capabilities.",
    image: "https://techneith.com/images/power_bi_connector/biconnectorillustration.jpeg",
    brand: { "@type": "Brand", name: "Techneith" },
    offers: {
      "@type": "Offer",
      price: 499,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 4.9,
      reviewCount: 362,
    },
  };

  return (
    <>
      <SEO
        title="Odoo Power BI Direct Connector"
        description="Have readily available data in Highly Dynamic Dashboards. Connect Odoo with Microsoft Power BI in one click with real-time data refresh capabilities."
        canonical="/products/odoo-power-bi-direct-connector"
        ogType="product"
        structuredData={structuredData}
      />

      {/* ===== HERO — Desktop ===== */}
      <section id="hero">
        <div className="hidden lg:block bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white pb-4 pt-20">
          <div className="mx-auto flex w-[85%] px-5 pt-5 xl:mt-10">
            {/* Left info */}
            <div className="mr-8 w-[60%] flex-grow">
              <h1 className="text-2xl font-bold md:text-4xl">Odoo Power BI Direct Connector</h1>
              <h2 className="mb-3 mt-2 md:text-lg">Connects Microsoft Power BI Directly to Odoo</h2>

              <div className="flex flex-col gap-2 text-sm">
                <h3><strong>Validity :</strong> Lifetime</h3>
                <h3><strong>Users :</strong> Unlimited</h3>
                <div className="flex items-center flex-wrap gap-1">
                  <h3><strong>Available Versions :</strong></h3>
                  {["12.0", "13.0", "14.0", "15.0", "16.0", "17.0", "18.0", "19.0"].map((v) => (
                    <span key={v} className="text-sm bg-gray-100 text-black rounded-sm px-2 border font-medium">{v}</span>
                  ))}
                </div>
              </div>

              <div className="mb-3 mt-3 flex items-center gap-3">
                <StarRating rating={4.9} count={362} />
                <span className="flex items-center gap-1 text-xs font-medium bg-gray-50 text-gray-800 rounded-sm border px-1.5 py-0.5">
                  <img src="/images/icons/users.png" alt="" className="w-3 h-3" />
                  1129 users
                </span>
              </div>

              <div className="my-2 flex flex-col gap-1 text-sm">
                <span>Product Copyright: <a href="/about-us" className="font-bold underline">Techneith</a></span>
                <span className="text-xs text-gray-400">Module Last updated 02/2026</span>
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
            <div className="border border-gray-200 rounded-b-sm overflow-hidden">
              <video className="w-full" autoPlay muted loop playsInline>
                <source src="/images/power_bi_connector/powerbinew.mp4" type="video/mp4" />
              </video>
            </div>

            <h2 className="mt-4 text-2xl font-bold">Odoo Power BI Direct Connector</h2>
            <h2 className="mb-3 mt-2 text-sm">Connects Microsoft Power BI Directly to Odoo</h2>

            <div className="flex flex-col gap-2 text-sm">
              <h3><strong>Validity :</strong> Lifetime</h3>
              <h3><strong>Users :</strong> Unlimited</h3>
              <div className="flex items-center flex-wrap gap-1">
                <h3><strong>Available Versions :</strong></h3>
                {["12.0", "13.0", "14.0", "15.0", "16.0", "17.0", "18.0", "19.0"].map((v) => (
                  <span key={v} className="text-sm bg-gray-100 text-black rounded-sm px-2 border font-medium">{v}</span>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <StarRating rating={4.9} count={362} />
              <span className="flex items-center gap-1 text-xs font-medium bg-gray-50 text-gray-800 rounded-sm border px-1.5 py-0.5">
                <img src="/images/icons/users.png" alt="" className="w-3 h-3" />
                1129 users
              </span>
            </div>

            {/* Mobile purchase card */}
            <div className="mt-4 px-2 pb-3">
              <div className="flex items-center justify-between pt-2">
                <p className="text-xl pr-2 font-semibold">Only for</p>
                <h2 className="text-3xl font-extrabold">499$<span className="px-2 text-gray-500 text-lg font-normal">/yearly</span></h2>
              </div>
              <div className="flex flex-col gap-1 items-end text-sm mt-1">
                <p className="text-gray-400">+ Free Installation support</p>
                <a href="/pricing/odoo-power-bi-direct-connector/" className="text-gray-400 hover:underline">Multiple pricing available</a>
              </div>
              <div className="flex justify-center py-3">
                <a href="/pricing/odoo-power-bi-direct-connector/" className="w-full rounded-lg text-center bg-indigo-600 px-4 py-2.5 text-base font-semibold text-white shadow hover:bg-indigo-700 transition-colors">
                  Purchase Now
                </a>
              </div>
              <h2 className="py-2 text-lg font-bold">What you will get:</h2>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><a href="https://youtu.be/AJw4fMPk6Rs?si=t8qPwQTDbzlNd5zs" target="_blank" rel="noopener noreferrer" className="hover:underline">Live Demo - Techneith&apos;s connector</a></li>
                <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Realtime Data Refresh</span></li>
                <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Odoo Expert help within 24 hrs</span></li>
                <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Flexible Data Table Selection</span></li>
                <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Secure Connection</span></li>
              </ul>
              <div className="my-3 border-t border-gray-200" />
              <p className="text-center text-sm font-bold text-white flex items-center justify-center gap-1">
                <span><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" class="inline" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M832 464h-68V240c0-70.7-57.3-128-128-128H388c-70.7 0-128 57.3-128 128v224h-68c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V496c0-17.7-14.3-32-32-32zM332 240c0-30.9 25.1-56 56-56h248c30.9 0 56 25.1 56 56v224H332V240zm460 600H232V536h560v304zM484 701v53c0 4.4 3.6 8 8 8h40c4.4 0 8-3.6 8-8v-53a48.01 48.01 0 1 0-56 0z">
                      </path>
                    </svg></span>
                Secure Payment
              </p>
              <div class="flex justify-center gap-2">
                  <div class="flex h-8 max-w-full items-center justify-center bg-gray-50 p-2 shadow-md">
                    <img src="/images/icons/stripe.webp" alt="" className="h-7 object-contain bg-gray-50 p-1 shadow-sm" />
                  </div>
                  <div class="flex h-8 max-w-full items-center justify-center bg-gray-50 p-2 shadow-md">
                    <img src="/images/icons/mastercard.webp" alt="" className="h-7 object-contain bg-gray-50 p-1 shadow-sm" />
                 </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAIN CONTENT ===== */}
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
                  <video className="w-full h-full" autoPlay muted loop playsInline>
                    <source src="/images/power_bi_connector/odoo-power-bi-short-video-compressed.mp4" type="video/mp4" />
                  </video>
                </BrowserMockup>
              </div>
            </div>

            {/* Features */}
            <div className="mt-8 rounded-md border border-gray-200 p-4">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 xl:text-2xl">Features</h2>
              <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-1 gap-y-2">
                {[
                  "See all your Odoo Data in Microsoft Power BI",
                  "Refresh in Just a Single Click",
                  "Simplify the Data Exports",
                  "Reach New Level with Dashboard Visualization",
                ].map((f) => (
                  <li key={f} className="flex items-start space-x-2 mt-2">
                    <span className="inline-block text-green-800 text-2xl leading-none mt-0.5">✓</span>
                    <h4 className="font-semibold">{f}</h4>
                  </li>
                ))}
              </ul>
            </div>

            {/* Installation guide */}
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
                Installation Guide
              </a>
            </div>

            {/* Long-form content */}
            <div className="mt-8">
              <h2 className="text-center mt-10 text-[#1a3454] text-3xl md:text-4xl font-bold">
                Odoo Power BI Direct Connector
              </h2>
              <div className="flex justify-center pt-3">
                <div className="bg-blue-500 rounded-full w-[60px] h-[5px]" />
              </div>

              <h2 className="text-center mt-10 text-[#1a3454] text-2xl md:text-3xl font-semibold">
                Improve Data Integration with Power BI Connector
              </h2>
              <p className="text-lg py-4 text-center max-w-3xl mx-auto">
                If you are looking to upscale your data reporting and analytics, then considering the best
                connectivity tool is no less than a saviour! We at Techneith offer a tool that builds a strong
                connection between your Odoo data and Microsoft Power BI. Further, it supports Odoo Sh as well.
              </p>

              {/* Highlights */}
              <div id="highlights">
                <h2 className="text-center mt-10 text-[#1a3454] text-2xl md:text-3xl font-semibold">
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
              <h2 className="text-center mt-10 text-[#1a3454] text-3xl font-bold">Full Demo</h2>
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
          <div className="relative hidden lg:block" style={{ flex: "0 0 35%", maxWidth: 400 }}>
            <div className="sticky top-20 z-10">
              <div className="rounded-b-lg bg-gray-50 shadow-2xl">
                <div className="px-5 pb-4 pt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xl pr-2 font-semibold">Only for</p>
                    <h2 className="text-3xl font-extrabold">
                      499$
                      <span className="px-2 text-gray-700 text-lg font-normal">/yearly</span>
                    </h2>
                  </div>

                  <div className="flex flex-col gap-1 mt-2 items-end text-sm">
                    <label className="flex items-center gap-1 text-gray-600">
                      <input type="checkbox" defaultChecked readOnly /> Free Installation support
                    </label>
                    <a href="/pricing/odoo-power-bi-direct-connector/" className="text-gray-400 text-sm hover:underline">
                      Multiple pricing available
                    </a>
                  </div>

                  <div className="flex justify-center py-3">
                    <a
                      href="/pricing/odoo-power-bi-direct-connector/"
                      className="w-full rounded-lg text-center bg-indigo-600 px-4 py-2.5 text-base font-semibold text-white shadow hover:bg-indigo-700 transition-colors"
                    >
                      Purchase Now
                    </a>
                  </div>

                  <h2 className="py-2 text-lg font-bold">What you will get:</h2>
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2 text-sm">
                      <span className="text-green-700">✓</span>
                      <a href="https://youtu.be/AJw4fMPk6Rs?si=t8qPwQTDbzlNd5zs" target="_blank" rel="noopener noreferrer" className="hover:underline">Live Demo - Techneith&apos;s connector</a>
                    </li>
                    <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Realtime Data Refresh</span></li>
                    <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Odoo Expert help within 24 hrs</span></li>
                    <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Flexible Data Table Selection</span></li>
                    <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Secure Connection</span></li>
                  </ul>

                  <div className="my-3 border-t border-gray-200" />

                  <p className="text-center text-sm font-bold text-gray-600 flex items-center justify-center gap-1">
                    <span><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" class="inline" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M832 464h-68V240c0-70.7-57.3-128-128-128H388c-70.7 0-128 57.3-128 128v224h-68c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V496c0-17.7-14.3-32-32-32zM332 240c0-30.9 25.1-56 56-56h248c30.9 0 56 25.1 56 56v224H332V240zm460 600H232V536h560v304zM484 701v53c0 4.4 3.6 8 8 8h40c4.4 0 8-3.6 8-8v-53a48.01 48.01 0 1 0-56 0z">
                      </path>
                    </svg></span>
                    Secure Payment
                  </p>

                  <div className="flex justify-center gap-2 mt-2">
                    <img alt="Mastercard" src="/images/icon/mastercard.webp" className="h-7 object-contain bg-gray-50 p-1 shadow-sm" />
                    <img alt="Stripe" src="/images/icon/stripe.webp" className="h-7 object-contain bg-gray-50 p-1 shadow-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CUSTOMER LOGO SLIDER ===== */}
      <section id="slider" className="pb-8">
        <h2 className="text-center my-10 mt-20 text-[#1a3454] text-3xl md:text-4xl font-bold">
          Our Happy Customers
        </h2>
        <div className="overflow-hidden">
          <div className="flex animate-scroll gap-8 py-4" style={{ width: "max-content" }}>
            {[...Array(13), ...Array(13)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-[150px] h-[80px] flex items-center justify-center">
                <img
                  src={`/images/company/powerbi/${(i % 13) + 1}.png`}
                  alt={`Customer ${(i % 13) + 1}`}
                  className="max-h-full max-w-full object-contain grayscale hover:grayscale-0 transition-all"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
       
      </section>

      {/* ===== FAQ ===== */}
      <section className="my-24 mx-auto px-6 xl:px-24 max-w-5xl">
        <div className="bg-gray-100 rounded-lg py-6">
          <h2 className="text-center my-10 text-[#1a3454] text-3xl md:text-4xl font-bold">
            Frequently Asked Questions
          </h2>
          <div className="w-4/5 m-auto">
            <FAQItem
              question="Why aren't you selling your connector on Odoo Store?"
              answer="For approximately two years, our connector has been available for purchase on the Odoo App Store. We proudly stand as the sole company offering a direct Odoo to Power BI connector. To safeguard our product from potential duplication, we have transitioned our sales operations to our dedicated website, techneith.com, effective January 1st, 2023."
              defaultOpen={true}
            />
            <FAQItem
              question="I want a customized version of this connector. What should I do?"
              answer="You can drop a mail at info@techneith.com"
            />
            <FAQItem
              question="Does this connector support different versions of Odoo like 12.0, 13.0, 14.0, 15.0, 16.0, 17.0?"
              answer="Absolutely, it works finely with all versions of Odoo such as 12.0, 13.0, 14.0, 15.0, 16.0, 17.0, 18.0, 19.0 and works on Odoo sh."
            />
            <FAQItem
              question="Is it compatible with Enterprise and Community?"
              answer="Yes, the connector is compatible with both Odoo Enterprise and Community editions."
            />
            <FAQItem
              question="Does this connector work with Odoo.sh?"
              answer="Yes, the connector works seamlessly with Odoo.sh hosting."
            />
          </div>
        </div>
      </section>
{/* ===== PRICING COMPARISON ===== */}
<section id="pricing" className="pb-16 pt-4 bg-[#F8F8F8]">
  <h2 className="text-3xl lg:text-4xl text-center font-bold">Power BI Advance Comparison</h2>
  <div className="flex justify-center pt-3">
    <div className="bg-blue-500 rounded-full w-[60px] h-[5px]"></div>
  </div>
  <div className="flex flex-wrap gap-5 items-start justify-center">

    {/* Direct Connector */}
    <div className="bg-[#3182CE] mt-5 flex rounded-lg p-5 shadow-md w-100 sm:w-[280px] flex-col text-white">
      <h2 className="text-lg my-2 font-medium">Power BI Direct Connector</h2>
      <div className="py-2 flex flex-col gap-2">
        {["Lifetime Access", "Access to all data", "One click setup", "Flexible table selection", "Secure connection", "Real Time Data Refresh"].map((item) => (
          <div key={item} className="flex items-center">
            <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0" xmlns="http://www.w3.org/2000/svg" height="15" width="15" style={{ color: "#00ff84" }}>
              <g>
                <path d="M0 0h24v24H0z" fill="none" />
                <path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z" />
              </g>
            </svg>
            <p className="px-3">{item}</p>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <a className="bg-[#7BAFE0] text-sm p-2 px-4 rounded-md" href="/pricing/odoo-power-bi-direct-connector/" rel="noopener">Buy Now</a>
      </div>
    </div>

    {/* Advance Connector */}
    <div className="bg-white mt-5 flex rounded-lg p-5 shadow-md w-100 sm:w-[280px] flex-col">
      <h2 className="text-lg my-2 font-medium">Power BI Advance Connector</h2>
      <div className="py-2 flex flex-col gap-2">
        <div className="flex items-center">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0" xmlns="http://www.w3.org/2000/svg" height="15" width="15" style={{ color: "#00ff84" }}>
            <g><path d="M0 0h24v24H0z" fill="none" /><path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z" /></g>
          </svg>
          <p className="text-[#3182CE] px-3">Everything in basic +</p>
        </div>
        {["Schedule Automatic Refresh", "Custom SQL query"].map((item) => (
          <div key={item} className="flex items-center">
            <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0" xmlns="http://www.w3.org/2000/svg" height="15" width="15" style={{ color: "#00ff84" }}>
              <g><path d="M0 0h24v24H0z" fill="none" /><path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z" /></g>
            </svg>
            <p className="px-3">{item}</p>
          </div>
        ))}
        <div className="flex items-center">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0" xmlns="http://www.w3.org/2000/svg" height="22" width="22" style={{ color: "#00ff84" }}>
            <g><path d="M0 0h24v24H0z" fill="none" /><path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z" /></g>
          </svg>
          <p className="px-3">Configure Gateway &amp; Publish Dashboards</p>
        </div>
      </div>
      <div className="mt-5">
        <a className="bg-[#3182CE] text-sm text-white p-2 px-4 rounded-md" href="/products/odoo-power-bi-advanced-connector/" rel="noopener" target="_blank">View Product</a>
      </div>
    </div>

    {/* Custom */}
    <div className="bg-white mt-5 flex rounded-lg p-5 shadow-md w-100 sm:w-[280px] flex-col">
      <h3 className="text-xl font-bold">Custom</h3>
      <h2 className="text-lg my-2 font-medium">Looking for Something Else? We can help!</h2>
      <div className="mt-5">
        <a className="bg-[#3182CE] text-sm text-white p-2 px-4 rounded-md" href="/contact-us" rel="noopener" target="_blank">Contact Us</a>
      </div>
    </div>

  </div>
</section>
      {/* ===== CTA ===== */}
      <section className="py-16 text-center">
        <h2 className="text-2xl font-bold text-[#1a3454] mb-4">Have questions?</h2>
        <p className="text-gray-600 mb-6">Our team is ready to help you get started.</p>
        <Link href="/contact-us" className="bg-[#1a3454] text-white text-lg px-10 py-3 rounded-md hover:bg-[#2a4a6a] transition-colors">
          Contact Us
        </Link>
      </section>
    </>
  );
}