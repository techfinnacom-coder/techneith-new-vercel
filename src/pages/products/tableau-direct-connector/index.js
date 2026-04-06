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

function YouTubeEmbed({ id, thumbnailSrc }) {
  const [playing, setPlaying] = useState(false);
  return playing ? (
    <iframe
      className="w-full h-full"
      src={`https://www.youtube.com/embed/${id}?autoplay=1`}
      title="YouTube video player"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  ) : (
    <div
      className="relative flex justify-center items-center cursor-pointer w-full h-full bg-gray-100"
      onClick={() => setPlaying(true)}
    >
      <img className="absolute w-[75px] h-[75px] z-10" src="/images/power_bi_connector/youtube-play-button.png" alt="Play" />
      <img className="w-full h-full object-cover" src={thumbnailSrc} alt="Odoo Tableau Demo" />
    </div>
  );
}

function ScreenshotCarousel() {
  const screenshots = [
    { src: "/images/tableau_direct_connector/odoo_settings.jpg", caption: "Save License Key & Generate Token" },
    { src: "/images/tableau_direct_connector/initial_tableau_view_after_connection_establishment.jpg", caption: "After Successful connection" },
    { src: "/images/tableau_direct_connector/initial_tableau_view_after_connection_establishment.jpg", caption: "Loading Extract data for Join" },
    { src: "/images/tableau_direct_connector/after_loading_extract_showing_priview.jpg", caption: "Showing preview after extract" },
    { src: "/images/tableau_direct_connector/loaded_data_in_sheet.jpg", caption: "Loaded Data in Sheet" },
    { src: "/images/tableau_direct_connector/chart2.png", caption: "Visualize your data" },
    { src: "/images/tableau_direct_connector/after_loading_extract_showing_priview.jpg", caption: "Showing preview after extract" },
  ];
  const [current, setCurrent] = useState(5);
  const prev = () => setCurrent((c) => (c === 0 ? screenshots.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === screenshots.length - 1 ? 0 : c + 1));

  return (
    <div className="relative">
      <div className="flex justify-center items-center">
        <img src={screenshots[current].src} alt={screenshots[current].caption} className="max-w-[500px] w-full" loading="lazy" />
      </div>
      <p className="text-base mt-2 text-gray-800 text-center">{screenshots[current].caption}</p>
      <button className="absolute top-1/2 left-0 -translate-y-1/2 z-10 flex w-[15%] items-center justify-center opacity-50 hover:opacity-90 transition-opacity" onClick={prev} aria-label="Previous">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6 text-black">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
      <button className="absolute top-1/2 right-0 -translate-y-1/2 z-10 flex w-[15%] items-center justify-center opacity-50 hover:opacity-90 transition-opacity" onClick={next} aria-label="Next">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6 text-black">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
}

export default function TableauDirectConnector() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Tableau Odoo Direct Connector",
    description: "Get your Odoo data integrated into Tableau directly. A strong connectivity tool to integrate Odoo CRM and Tableau software.",
    image: "https://techneith.com/images/tableau_direct_connector/tableauillustrator.jpeg",
    brand: { "@type": "Brand", name: "Techneith" },
    offers: {
      "@type": "Offer",
      price: 1440,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 5,
      reviewCount: 114,
    },
  };

  return (
    <>
      <SEO
        title="Tableau Odoo Direct Connector"
        description="Get your Odoo data integrated into Tableau directly. A strong connectivity tool to integrate Odoo CRM and Tableau software."
        canonical="/products/tableau-direct-connector"
        ogType="product"
        structuredData={structuredData}
      />

      {/* ===== HERO — Desktop ===== */}
      <section id="hero">
        <div className="hidden lg:block bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white pb-4 pt-20">
          <div className="mx-auto flex w-[85%] px-5 pt-5 xl:mt-10">
            {/* Left info */}
            <div className="mr-8 w-[60%] flex-grow">
              <h1 className="text-2xl font-bold md:text-4xl">Tableau Odoo Direct Connector</h1>
              <h2 className="mb-3 mt-2 md:text-lg">Get your Odoo data integrated into Tableau directly</h2>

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
                <StarRating rating={5} count={114} />
                <span className="flex items-center gap-1 text-xs font-medium bg-gray-50 text-gray-800 rounded-sm border px-1.5 py-0.5">
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" className="w-3 h-3" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                  312 Odoo users
                </span>
              </div>

              <div className="my-2 flex flex-col gap-1 text-sm">
                <span>Product Copyright: <a href="/about-us" className="font-bold underline">Techneith</a></span>
              </div>
            </div>

            {/* Right — browser mockup */}
            <div className="relative" style={{ flex: "0 0 35%", maxWidth: 400 }}>
              <div className="sticky top-4 z-10">
                <BrowserMockup>
                  <img
                    className="absolute top-0 left-0 w-20 sm:w-24 md:w-32 lg:w-16 z-10"
                    src="/images/power_bi_connector/bestseller.png"
                    alt="best seller"
                  />
                  <img
                    loading="lazy"
                    src="/images/tableau_direct_connector/tableauillustrator.jpeg"
                    alt="Tableau Odoo Direct Connector"
                    className="w-full h-full object-cover"
                  />
                </BrowserMockup>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile hero */}
        <div className="block lg:hidden bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 pb-6 pt-10 text-white">
          <div className="mx-auto w-full max-w-3xl px-5">
            <div className="border border-gray-200 rounded-b-sm overflow-hidden relative">
              <img
                loading="lazy"
                className="absolute top-0 left-0 w-20 sm:w-24 md:w-32 lg:w-16 z-10"
                src="/images/power_bi_connector/bestseller.png"
                alt="best seller"
              />
              <img
                    loading="lazy"
                    src="/images/tableau_direct_connector/tableauillustrator.jpeg"
                    alt="Tableau Odoo Direct Connector"
                    className="w-full h-full object-cover"
                  />
            </div>

            <h1 className="mt-4 text-2xl font-bold md:text-4xl">Tableau Odoo Direct Connector</h1>
            <h2 className="mb-3 mt-2 text-sm md:text-lg">Get your Odoo data integrated into Tableau directly</h2>

            <div className="flex flex-col gap-2 text-sm">
              <h3><strong>Validity :</strong> Lifetime</h3>
              <h3><strong>Users :</strong> Unlimited</h3>
              <div className="flex items-center flex-wrap gap-1">
                <h3><strong>Available Versions :</strong></h3>
                {["12.0", "13.0", "14.0", "15.0", "16.0", "17.0", "18.0", "19.0"].map((v) => (
                  <span key={v} className="text-sm bg-gray-100 text-black rounded-sm px-2 h-fit border font-medium">{v}</span>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <StarRating rating={5} count={114} />
              <span className="flex items-center gap-1 text-xs font-medium bg-gray-50 text-gray-800 rounded-sm border px-1.5 py-0.5">
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" className="w-3 h-3" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                </svg>
                312 Odoo users
              </span>
            </div>

            {/* Mobile purchase card */}
            <div className="mt-4 px-2 pb-3">
              <div className="flex items-center justify-between pt-2">
                <p className="text-xl pr-2 font-semibold">Price</p>
                <h2 className="text-3xl font-extrabold">1440$</h2>
              </div>
              <div className="flex flex-col gap-1 items-end text-sm mt-1">
                <p className="text-gray-400">+ Free Installation support</p>
              </div>
              <div className="flex justify-center py-3">
                <a href="/contact-us/" className="w-full rounded-lg text-center bg-indigo-600 px-4 py-2.5 text-base font-semibold text-white shadow hover:bg-indigo-700 transition-colors md:text-lg">
                  Purchase Now
                </a>
              </div>

              <h2 className="py-2 text-lg font-bold">What you will get:</h2>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2 text-sm">
                  <span className="text-green-700">✓</span>
                  <span>Get all your Odoo data in Tableau</span>
                </li>
                <li className="flex items-center space-x-2 text-sm">
                  <span className="text-green-700">✓</span>
                  <a className="hover:underline" href="https://youtu.be/70CsVS-Y9B8?si=4TgMU4QYUKGw9P3Q" target="_blank" rel="noopener noreferrer">Live Demo - Connect Odoo with Tableau Server</a>
                </li>
                <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Odoo Expert help within 24 hrs</span></li>
                <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Flexible Data Table Selection</span></li>
                <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Secure Connection</span></li>
              </ul>

              <div className="my-3 border-t border-gray-200" />
              <p className="text-center text-sm font-bold text-white flex items-center justify-center gap-1">
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" className="inline" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                  <path d="M832 464h-68V240c0-70.7-57.3-128-128-128H388c-70.7 0-128 57.3-128 128v224h-68c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V496c0-17.7-14.3-32-32-32zM332 240c0-30.9 25.1-56 56-56h248c30.9 0 56 25.1 56 56v224H332V240zm460 600H232V536h560v304zM484 701v53c0 4.4 3.6 8 8 8h40c4.4 0 8-3.6 8-8v-53a48.01 48.01 0 1 0-56 0z" />
                </svg>
                Secure Payment
              </p>
              <div className="flex justify-center gap-2 mt-2">
                <div className="flex h-8 max-w-full items-center justify-center bg-gray-50 p-2 shadow-md">
                  <img loading="lazy" alt="Mastercard" width="42" height="22" className="object-contain" src="https://wsrv.nl/?url=https%3A%2F%2Fcodedamn.com%2Fassets%2Fimages%2Fpayments%2Fmastercard.svg&w=84&q=70&output=webp" />
                </div>
                <div className="flex h-8 max-w-full items-center justify-center bg-gray-50 p-2 shadow-md">
                  <img loading="lazy" alt="Stripe" width="56" height="28" className="object-contain" src="https://wsrv.nl/?url=https%3A%2F%2Fcodedamn.com%2Fassets%2Fimages%2Fpayments%2Fstripe.png&w=112&q=70&output=webp" />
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
            {/* Features */}
            <div className="mt-8 rounded-md border border-gray-200 p-4">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 xl:text-2xl">Features</h2>
              <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-1 gap-y-2">
                <li className="flex items-start space-x-2 mt-2">
                  <span className="inline-block text-green-800 text-2xl leading-none mt-0.5">✓</span>
                  <div>
                    <h4 className="font-semibold">Get all your Odoo data in Tableau -</h4>
                    <ul className="list-disc pl-4 text-sm mt-1">
                      <li>After integration you get all your Odoo data and custom modules in Tableau</li>
                      <li>Then, you can easily access the data and analyze it better</li>
                    </ul>
                  </div>
                </li>
                <li className="flex items-start space-x-2 mt-4">
                  <span className="inline-block text-green-800 text-2xl leading-none mt-0.5">✓</span>
                  <div>
                    <h4 className="font-semibold">Share and Publish Data Sources to other Tableau products -</h4>
                    <ul className="list-disc pl-4 text-sm mt-1">
                      <li>Techneith connector provides the license to publish the data source and worksheets to Tableau Cloud and Tableau Server.</li>
                    </ul>
                  </div>
                </li>
                <li className="flex items-start space-x-2 mt-2">
                  <span className="inline-block text-green-800 text-2xl leading-none mt-0.5">✓</span>
                  <div>
                    <h4 className="font-semibold">Use for Tableau Public Too -</h4>
                    <ul className="list-disc pl-4 text-sm mt-1">
                      <li>A one-time purchase of a connector for your Tableau Desktop can also be used for Tableau Public. No doubt this is a useful and good investment!</li>
                    </ul>
                  </div>
                </li>
                <li className="flex items-start space-x-2 mt-4">
                  <span className="inline-block text-green-800 text-2xl leading-none mt-0.5">✓</span>
                  <div>
                    <h4 className="font-semibold">Single Click Refresh -</h4>
                    <ul className="list-disc pl-4 text-sm mt-1">
                      <li>You can refresh any data in Odoo from the Tableau desktop with a single click. It saves your precious time!</li>
                    </ul>
                  </div>
                </li>
              </ul>
            </div>

            {/* Long-form content */}
            <div className="mt-8">
              <h2 className="text-center mt-10 text-[#1a3454] text-3xl md:text-4xl font-bold">
                Tableau Odoo Direct Connector
              </h2>
              <div className="flex justify-center pt-3">
                <div className="bg-blue-500 rounded-full w-[60px] h-[5px]" />
              </div>

              <h2 className="text-center mt-10 text-[#1a3454] text-2xl md:text-3xl font-semibold">
                Massive data interpretation using Tableau!
              </h2>
              <p className="text-lg py-4 text-center max-w-3xl mx-auto">
                Tableau is a Business Integration (BI) tool that helps organizations to analyze
                and visualize data. You can create charts, graphs, maps, and dashboards and it
                generates visual insights for satisfactory understanding in order to make
                future business decisions. Because of such great features, it is counted among
                the best tools in Business Intelligence.
              </p>
              <p className="text-base text-center max-w-3xl mx-auto py-2">
                A strong connectivity tool to integrate Odoo CRM and Tableau software assists in
                improving business productivity by reducing manual work. Connectors make the
                integration process easier, quick and secure. Moreover, Techneith&apos;s Tableau
                Odoo Connector comes with highly customizable integration features to make the
                process client-centric.
              </p>

              {/* Highlights */}
              <section className="mt-4" id="highlights">
                <h2 className="text-center mt-10 text-[#1a3454] text-2xl md:text-3xl font-semibold">
                  Connector Preview
                </h2>
                <div className="flex flex-col items-center pt-4">
                  <h3 className="py-2 font-semibold text-center text-xl">
                    Connects your Odoo directly to Tableau<br />
                    This module works on <strong>Odoo Sh</strong> as well
                  </h3>
                  <img
                    loading="lazy"
                    className="my-5 inline-block w-full lg:w-[90%]"
                    src="/images/power_bi_connector/top3images2.png"
                    alt="Tableau Odoo Connector Preview"
                  />
                </div>

                <div className="flex flex-col items-center justify-center">
                  <h3 className="mt-6 py-2 text-xl font-semibold text-center">
                    Time to load data : Connector performance in loading data directly
                    from <strong>Odoo</strong> to <strong>Tableau</strong>
                  </h3>
                  <img
                    loading="lazy"
                    className="block w-[90%] sm:w-[80%] lg:w-[65%] h-auto"
                    src="/images/power_bi_connector/benchmark.jpeg"
                    alt="Time to load data benchmark"
                  />
                  <p className="text-center text-base mx-[10%] mt-4">
                    <span className="font-bold">Note :</span> This connector is direct
                    connection of Tableau Desktop with your Odoo Server. We have used
                    T2.MEDIUM server for this test, transfer speed can be significantly
                    fast depending on your server configuration. Tables with fewer columns
                    will take only fraction of what above benchmark shows. Even if you
                    have a HUGE DATA this connector can load it without failing or
                    without missing a single record.
                  </p>
                </div>
              </section>

              {/* Screenshots */}
              <div className="pt-16" id="reviews">
                <h2 className="text-center mt-10 text-[#1a3454] text-3xl font-bold">Screenshots</h2>
                <div className="flex justify-center mb-16 pt-3">
                  <div className="bg-blue-500 rounded-full w-[60px] h-[5px]" />
                </div>
                <ScreenshotCarousel />
              </div>

              {/* Tableau with Odoo CRM */}
              <section>
                <h2 className="text-center mt-10 text-[#1a3454] text-2xl md:text-3xl font-semibold">
                  Tableau with Odoo CRM
                </h2>
                <p className="text-center py-2 max-w-3xl mx-auto">
                  Odoo CRM (Customer Relationship Management) is a most effective platform
                  that helps in managing interactions with customers and organizations and
                  enhances customer satisfaction. Odoo CRM features include customer
                  management, attracting leads, sales management, ease of communication, and
                  increasing sales. Tableau effects in managing massive data after using
                  Techneith&apos;s Direct Connector.
                </p>
              </section>

              {/* Why Tableau with Odoo CRM */}
              <section>
                <h2 className="text-center mt-10 text-[#1a3454] text-2xl md:text-3xl font-semibold">
                  Why Tableau with Odoo CRM?
                </h2>
                <ul className="text-base mt-4">
                  <li className="text-left drop-shadow-lg shadow-2xl px-4 py-4">
                    <h3 className="py-4 text-[#1a3454] text-xl md:text-2xl">Get all your Odoo data in Tableau</h3>
                    <p>Once Tableau Odoo integration is done, you get all your Odoo data and custom modules in Tableau. Then, you can easily access the data and analyze it better.</p>
                  </li>
                  <li className="text-right px-4 py-4">
                    <h3 className="py-4 text-[#1a3454] text-xl md:text-2xl">Use Odoo for Tableau Public Too</h3>
                    <p>A one-time purchase of a connector for your Tableau Desktop can also be used for Tableau Public. No doubt this is a useful and good investment!</p>
                  </li>
                  <li className="text-left drop-shadow-lg shadow-2xl px-4 py-4">
                    <h3 className="py-4 text-[#1a3454] text-xl md:text-2xl">Customizable</h3>
                    <p>Tailor your integration of Odoo and Tableau as per your organization-specific needs. Customization adds a personal touch that makes visualization and analysis effective.</p>
                  </li>
                  <li className="text-right px-4 py-4">
                    <h3 className="py-4 text-[#1a3454] text-xl md:text-2xl">Single Click Refresh</h3>
                    <p>You can refresh any data in Odoo from the Tableau desktop with a single click. It saves your precious time!</p>
                  </li>
                  <li className="text-left drop-shadow-lg shadow-2xl px-4 py-4">
                    <h3 className="py-4 text-[#1a3454] text-xl md:text-2xl">Flexible Selection</h3>
                    <p>Our connectors provide flexibility while selecting data or tables, so select a little or as much as you want to!</p>
                  </li>
                  <li className="text-right px-4 py-4">
                    <h3 className="py-4 text-[#1a3454] text-xl md:text-2xl">Secure Connection</h3>
                    <p>You don&apos;t need to worry about security or data leaks, because we provide a token-based connection to eradicate the risk.</p>
                  </li>
                </ul>
              </section>
            </div>

            {/* Watch Demo */}
            <div className="mt-16" id="live_demo">
              <h2 className="text-center mt-10 text-[#1a3454] text-3xl font-bold">Watch Demo</h2>

              <h3 className="text-xl lg:text-xl py-2 text-center">
                Watch how to connect Odoo with Tableau Cloud
              </h3>
              <div className="my-10 flex w-full items-center justify-center">
                <BrowserMockup className="sm:h-[285px] sm:w-[450px] lg:h-[380px] lg:w-[600px]">
                  <YouTubeEmbed id="pwndZDXfBUw" thumbnailSrc="/images/tableau_direct_connector/tableauillustrator.jpeg" />
                </BrowserMockup>
              </div>

              <h3 className="text-xl lg:text-xl py-2 text-center">
                Watch how to connect Odoo with Tableau Server
              </h3>
              <div className="my-10 flex w-full items-center justify-center">
                <BrowserMockup className="sm:h-[285px] sm:w-[450px] lg:h-[380px] lg:w-[600px]">
                  <YouTubeEmbed id="mQ-0w3OX5zE" thumbnailSrc="/images/tableau_direct_connector/tableauillustrator.jpeg" />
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
                    <p className="text-3xl font-extrabold">Price</p>
                    <h2 className="text-3xl font-extrabold">1440$</h2>
                  </div>

                  <div className="flex flex-col gap-1 mt-2 items-end text-sm">
                    <p className="text-gray-600">Free Installation Support</p>
                  </div>

                  <div className="flex justify-center py-3">
                    <a href="/contact-us/" className="w-full rounded-lg text-center bg-indigo-600 px-4 py-2.5 text-base font-semibold text-white shadow hover:bg-indigo-700 transition-colors md:text-lg">
                      Purchase Now
                    </a>
                  </div>

                  <h2 className="py-2 text-lg font-bold">What you will get:</h2>
                  <ul className="space-y-2">
                    <li className="flex items-center space-x-2 text-sm">
                      <span className="text-green-700">✓</span>
                      <span>Get all your Odoo data in Tableau</span>
                    </li>
                    <li className="flex items-center space-x-2 text-sm">
                      <span className="text-green-700">✓</span>
                      <a className="hover:underline" target="_blank" rel="noopener noreferrer" href="https://youtu.be/70CsVS-Y9B8?si=4TgMU4QYUKGw9P3Q">Live Demo - Connect Odoo with Tableau</a>
                    </li>
                    <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Odoo Expert help within 24 hrs</span></li>
                    <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Flexible Data Table Selection</span></li>
                    <li className="flex items-center space-x-2 text-sm"><span className="text-green-700">✓</span><span>Secure Connection</span></li>
                  </ul>

                  <div className="my-3 border-t border-gray-200" />

                  <p className="text-center text-sm font-bold text-gray-600 flex items-center justify-center gap-1">
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" className="inline" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M832 464h-68V240c0-70.7-57.3-128-128-128H388c-70.7 0-128 57.3-128 128v224h-68c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V496c0-17.7-14.3-32-32-32zM332 240c0-30.9 25.1-56 56-56h248c30.9 0 56 25.1 56 56v224H332V240zm460 600H232V536h560v304zM484 701v53c0 4.4 3.6 8 8 8h40c4.4 0 8-3.6 8-8v-53a48.01 48.01 0 1 0-56 0z" />
                    </svg>
                    Secure Payment
                  </p>

                  <div className="flex justify-center gap-2 mt-2">
                    <div className="flex h-8 max-w-full items-center justify-center bg-gray-50 p-2 shadow-md">
                      <img loading="lazy" alt="Mastercard" width="42" height="22" className="object-contain" src="https://wsrv.nl/?url=https%3A%2F%2Fcodedamn.com%2Fassets%2Fimages%2Fpayments%2Fmastercard.svg&w=84&q=70&output=webp" />
                    </div>
                    <div className="flex h-8 max-w-full items-center justify-center bg-gray-50 p-2 shadow-md">
                      <img loading="lazy" alt="Stripe" width="56" height="28" className="object-contain" src="https://wsrv.nl/?url=https%3A%2F%2Fcodedamn.com%2Fassets%2Fimages%2Fpayments%2Fstripe.png&w=112&q=70&output=webp" />
                    </div>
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

      {/* ===== Odoo Tableau Integration ===== */}
      <section className="w-4/5 text-center mx-auto">
        <h2 className="text-center mt-10 text-[#1a3454] text-2xl md:text-3xl font-semibold">
          Odoo Tableau Integration
        </h2>
        <p className="text-center text-base text-black py-2">
          Odoo ERP is the all-in-one open-source suite of all business apps and tools,
          widely used for billing, accounting, e-commerce, CRM, project management,
          inventory management, and more. To run all these functions in one place, it has
          its own dashboards, but Tableau has some limitations. Therefore integrating
          Tableau with Odoo can ease the task of analyzing data.
        </p>
        <p className="text-center text-base text-black py-2">
          Connecting these two apps using Techneith Tableau Odoo Connector helps in
          achieving better outputs. You will get all your Odoo data in Tableau and create
          analytical reports and dashboards. In such a way, you will increase your
          workflow, make data reporting efficient and save your time by automation.
        </p>
      </section>

      {/* ===== FAQ ===== */}
      <section className="my-24 mx-auto px-6 xl:px-24 max-w-5xl">
        <div className="bg-gray-100 rounded-lg py-6">
          <h2 className="text-center my-10 text-[#1a3454] text-3xl md:text-4xl font-bold">
            Frequently Asked Questions
          </h2>
          <div className="w-4/5 m-auto">
            <FAQItem
              question="Whom to contact for customization?"
              answer="You can drop a mail at info@techneith.com"
              defaultOpen={true}
            />
            <FAQItem
              question="Does it support all Odoo versions such as 12, 13, 14 and Odoo sh as well?"
              answer="Yes. It supports all Odoo versions such as 12, 13, and 14 and works on Odoo sh as well."
            />
            <FAQItem
              question="Does it support both Community and Enterprise?"
              answer="Yes, it supports both Community and Enterprise versions."
            />
            <FAQItem
              question="Do I need to buy the module again for a different version when I upgrade?"
              answer="Yes, if you choose to upgrade your odoo to a different version then you will have to buy again but feel free to get in touch with us directly during the upgrade and we might give you a discount on the same because you have been a loyal customer already using our module."
            />
            <FAQItem
              question="Does your connector work on Tableau Public?"
              answer="Yes. Once the data is fetched in the Tableau desktop you can make dashboards or worksheets and then you can publish it in Tableau public and share it with anyone over the web. Also, you can refresh the published worksheet from the Tableau desktop."
            />
            <FAQItem
              question="Does your connector work on the Tableau Server?"
              answer={
                <>
                  No. We don&apos;t have a direct connector for the Tableau server but you can publish the data sources and worksheets from your Tableau Desktop and you can refresh manually from your Tableau server or if you need a periodic automatic refresh then you can schedule from your Tableau server. For connecting to the Tableau server with this connector refer to this video{" "}
                  <a href="https://www.youtube.com/watch?v=mQ-0w3OX5zE" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.youtube.com/watch?v=mQ-0w3OX5zE</a>
                </>
              }
            />
            <FAQItem
              question="Does your connector work on Tableau Cloud?"
              answer={
                <>
                  No. We don&apos;t have a direct connector for Tableau online/cloud but you can publish the data sources and worksheets from your Tableau Desktop and you can refresh manually from Bridge or if you need a periodic automatic refresh then you can use the Tableau Bridge client software hosted on a server. For connecting to tableau cloud with this connector refer to this video{" "}
                  <a href="https://www.youtube.com/watch?v=pwndZDXfBUw" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.youtube.com/watch?v=pwndZDXfBUw</a>
                </>
              }
            />
            <FAQItem
              question="How to use the Tableau Bridge client?"
              answer={
                <>
                  You can check this link:{" "}
                  <a href="https://help.tableau.com/current/online/en-us/to_sync_local_data.htm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Click Here</a>
                </>
              }
            />
            <FAQItem
              question="Can I use the connector on 1 project only?"
              answer="Yes, the connector works on one ODOO project only (Staging and Production included)."
            />
            <FAQItem
              question="Do you provide Tableau dashboard Customization as well?"
              answer="Sure, feel free to reach out to us at info@techneith.com and we will be happy to help."
            />
          </div>
        </div>
      </section>

      {/* ===== GET IN TOUCH ===== */}
      <section className="pt-16 bg-[#F8F8F8]" id="get_in_touch">
        <div className="bg-white p-5">
          <div className="flex flex-col md:flex-row md:justify-around items-center">
            <div className="flex items-center gap-5">
              <div className="hidden md:block">
                <svg viewBox="0 0 48 48" fill="currentColor" stroke="currentColor" strokeWidth="0" xmlns="http://www.w3.org/2000/svg" height="120" width="120">
                  <path d="M29,43v-4.6l2.6,0.5c2.9,0.6,5.6-1.5,5.8-4.4L38,28l2.9-1.2c1-0.4,1.4-1.6,0.8-2.6L38,18 c-0.6-7.6-4.9-15-16-15C10.6,3,5,11.4,5,20c0,3.7,1.3,6.9,3.3,9.6c1.8,2.5,2.7,5.5,2.7,8.5l0,4.8H29z" fill="#FFB74D" />
                  <polygon points="29,43 29,38.4 22,37 22,43" fill="#FF9800" />
                  <circle cx="33.5" cy="21.5" fill="#784719" r="1.5" />
                  <path d="M21.4,3C12.3,3,5,10.3,5,19.4c0,11.1,6,11.4,6,18.6l2.6-0.9c2.1-0.7,3.9-2.3,4.7-4.4l2.8-6.8L27,23v-6 c0,0,7-3.8,7-10.3C31,4.2,25.7,3,21.4,3z" fill="#FF5722" />
                  <g fill="#546E7A">
                    <path d="M21,2.1c-0.6,0-1,0.4-1,1v13.9c0,0.6,0.4,1,1,1s1-0.4,1-1V3.1C22,2.5,21.6,2.1,21,2.1z" />
                    <path d="M36.9,31.9c-7.9,0-10.3-4.9-10.4-5.1c-0.2-0.5-0.8-0.7-1.3-0.5c-0.5,0.2-0.7,0.8-0.5,1.3 c0.1,0.3,3,6.3,12.2,6.3c0.6,0,1-0.4,1-1S37.4,31.9,36.9,31.9z" />
                  </g>
                  <circle cx="37" cy="33" fill="#37474F" r="2" />
                  <circle cx="21" cy="23" fill="#37474F" r="7" />
                  <circle cx="21" cy="23" fill="#546E7A" r="4" />
                </svg>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <h3 className="text-center text-xl sm:text-2xl md:text-3xl font-bold">Get In Touch</h3>
                <p className="text-center text-sm sm:text-md md:text-lg py-3">
                  We are eager to discuss your business needs, and answer any question you may have.
                </p>
              </div>
            </div>
            <Link href="/contact-us" className="p-2 mt-2 px-5 border border-[#3182CE] rounded-md bg-white text-[#3182CE]">
              Contact Us
            </Link>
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