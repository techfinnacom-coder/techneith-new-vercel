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

const keyFeatures = [
  {
    icon: "/images/power_bi_connector/purchase.svg",
    title: "One Time Purchase",
    desc: "No yearly license model. Buy one time and use for unlimited users.",
  },
  {
    icon: "/images/power_bi_connector/refresh.svg",
    title: "Automatic Schedule Refresh using gateway",
    desc: "Automatic Refresh features for any data change in Odoo from Power BI Advanced Connector",
  },
  {
    icon: "/images/power_bi_connector/windows.svg",
    title: "One Click Setup on Windows System",
    desc: "One click setup on Windows with Secure and Signed Connector EXE",
  },
  {
    icon: "/images/power_bi_connector/powerbi.svg",
    title: "Get all your Odoo data in Power BI",
    desc: "You get to see ALL your Odoo data in Power BI (even custom modules data)",
  },
  {
    icon: "/images/power_bi_connector/secure.svg",
    title: "Secure Connection",
    desc: "Unique token based connection with your Odoo, hence no security risk",
  },
  {
    icon: "/images/power_bi_connector/sql.svg",
    title: "Get data using complex SQL queries",
    desc: "Retrieve data using complex SQL queries as you want",
  },
];

const reviews = [
  {
    title: "Great Support",
    stars: 5,
    text: "Their customer service is great. They can solve all your questions quickly and simply. Thank you!",
    author: "Alexa",
    company: "FSL AYNI",
  },
  {
    title: "Excellent Service and App",
    stars: 4,
    text: "Super helpful support team and the app works extremely efficiently.",
    author: "Xiao Yu",
    company: "VIATechnik",
  },
  {
    title: "Great app & support",
    stars: 5,
    text: "Great app and very quick and helpful support.",
    author: "Oscar Bettello",
    company: "Thema USA",
  },
  {
    title: "We needed an API to connect ODOO with PowerBi and this was just it.",
    stars: 5,
    text: "It works great and it has been really useful for our business. Nikhil helped us exactly at the moment we needed some advice and he even agreed to have a call with us to get the best of the API. We would really recommend this connector and for sure we will be getting some more products from Techneit in the near future. Thanks!",
    author: "Chris Baker",
    company: "Generator Rentals, Coast Group",
  },
  {
    title: "Best product to find",
    stars: 5,
    text: "I have used this connector for one of my custom CRM applications and its serves the purpose. Great connector to have with my app.",
    author: "Guillaume",
    company: "Groupe Randolph Inc.",
  },
  {
    title: "Great product! Awesome Tool.",
    stars: 5,
    text: "It was an excellent purchase. I consider it to be the best Power BI connector on the market. Even better has been the customer service given by Nikhil, always available to answer any questions. Recommended product.",
    author: "Muhammad Syed",
    company: "THH",
  },
];

function CheckIcon({ color = "#00ff84", size = 15 }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0" xmlns="http://www.w3.org/2000/svg" height={size} width={size} style={{ color }}>
      <g>
        <path d="M0 0h24v24H0z" fill="none" />
        <path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z" />
      </g>
    </svg>
  );
}

export default function OdooPowerBIAdvancedConnector() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Odoo Power BI Advance Connector",
    description: "Connects your Odoo directly to Power BI with Automatic Schedule Refresh and SQL query feature.",
    image: "https://techneith.com/images/power_bi_connector/advanceConnector.png",
    brand: { "@type": "Brand", name: "Techneith" },
    offers: {
      "@type": "Offer",
      price: 2499,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 5,
      reviewCount: 289,
    },
  };

  return (
    <>
      <SEO
        title="Odoo Power BI Advance Connector"
        description="Connects your Odoo directly to Power BI with Automatic Schedule Refresh and SQL query feature."
        canonical="/products/odoo-power-bi-advanced-connector"
        ogType="product"
        structuredData={structuredData}
      />

      {/* ===== HERO ===== */}
      <section className="mt-[90px] px-2" id="hero">
        <div className="w-full">
          <div className="sm:px-10 md:px-10 lg:px-32 grid gap-2 grid-cols-1 md:grid-cols-2">
            {/* Left — Video */}
            <div className="flex justify-center items-center">
              <BrowserMockup className="w-full">
                <video className="w-full h-full" autoPlay muted loop playsInline>
                  <source src="/images/power_bi_connector/powerbinew.mp4" type="video/mp4" />
                </video>
              </BrowserMockup>
            </div>

            {/* Right — Details */}
            <div className="px-5 flex items-center">
              <div className="flex flex-col sm:gap-1 lg:gap-5">
                <div className="flex flex-col lg:flex-row">
                  <h1 className="w-full text-3xl sm:text-5xl mb-5 md:mb-2 py-2 font-bold">
                    Odoo Power BI Advance Connector
                  </h1>
                  <div className="flex flex-row items-center gap-6 lg:gap-0 lg:flex-col lg:items-end">
                    <div className="flex items-center flex-row">
                      <p className="text-xl">USD</p>
                      <p className="text-3xl font-bold">2499</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-start gap-2 sm:gap-5">
                  <div className="flex justify-start gap-2">
                    <div className="flex items-center">
                      <p className="mr-1">289</p>
                      <StarRating rating={5} count={289} />
                    </div>
                    <div className="flex items-center mx-2">
                      <svg viewBox="0 0 24 24" fill="currentColor" strokeWidth="0" xmlns="http://www.w3.org/2000/svg" height="16" width="16">
                        <g>
                          <path d="M0 0h24v24H0z" fill="none" />
                          <path d="M4 6.414L.757 3.172l1.415-1.415L5.414 5h15.242a1 1 0 0 1 .958 1.287l-2.4 8a1 1 0 0 1-.958.713H6v2h11v2H5a1 1 0 0 1-1-1V6.414zM6 7v6h11.512l1.8-6H6zm-.5 16a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm12 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
                        </g>
                      </svg>
                      <p className="mx-2">674</p>
                    </div>
                  </div>
                  <p className="text-gray-700"><span className="text-black pr-2">Validity:</span> Lifetime</p>
                </div>

                <div className="flex gap-1 flex-wrap">
                  <p className="py-1">Available Versions:</p>
                  <div className="flex py-1 gap-1 flex-wrap">
                    {["12.0", "13.0", "14.0", "15.0", "16.0", "17.0", "18.0", "19.0"].map((v) => (
                      <span key={v} className="text-sm bg-[#EDF2F7] rounded-sm px-2 border font-medium h-fit">{v}</span>
                    ))}
                  </div>
                </div>

                <div className="py-2 mt-3 flex gap-6">
                  <a href="https://buy.stripe.com/3cs01x6pPaNP01i8xi" className="p-2 bg-[#3182CE] px-4 text-white rounded-md" target="_blank" rel="noopener noreferrer">
                    Buy Now
                  </a>
                </div>

                {/* Special Offer */}
                <div className="flex flex-col rounded-lg mt-4 w-full items-center md:items-start">
                  <div className="w-full flex flex-col items-center border border-[#0969da] bg-[#21729233] shadow-xl rounded-xl py-2 px-4">
                    <h3 className="text-bold text-white bg-[#105e75] py-2 pl-4 pr-2 mr-2 rounded-xl min-w-[126px] text-center">
                      Special Offer:&nbsp;
                    </h3>
                    <p className="text-center mt-2 text-[#383838] font-semibold">
                      Have already bought Power BI Basic Connector (Lifetime)?<br />
                      Get a discounted price for this purchase. Contact us now
                    </p>
                    <p className="text-center">
                      To avail this offer contact us{" "}
                      <a className="underline" href="mailto:info@techneith.com">info@techneith.com</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== KEY FEATURES ===== */}
      <section className="mt-20" id="key_features">
        <div className="px-2">
          <div className="px-2 py-10 rounded-t-[35px] bg-[#EDF2F7]">
            <div className="flex justify-center flex-col items-center">
              <h1 className="text-3xl text-center font-bold">
                Odoo Power BI Direct Connector Advanced
              </h1>
              <h2 className="text-center my-2 font-light text-2xl">
                Connects your Odoo directly to Power BI with Automatic Schedule Refresh
                and SQL query feature
              </h2>
              <img
                className="my-10 inline-block w-full lg:w-[70%]"
                src="/images/power_bi_connector/advanceConnector.png"
                alt="Power BI Advanced Connector"
              />
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-4xl my-10 text-center font-bold">
              Key Features
            </h2>
            <div className="my-5 gap-5 grid grid-cols-1 md:grid-cols-2 lg:px-16">
              {keyFeatures.map((feature) => (
                <div key={feature.title} className="flex bg-white rounded-md items-center">
                  <div className="p-5">
                    <img className="block w-[80px]" src={feature.icon} alt={feature.title} />
                  </div>
                  <div className="flex flex-col px-2">
                    <h3 className="font-bold text-lg">{feature.title}</h3>
                    <p className="text-md text-[#77859B]">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== HIGHLIGHTS ===== */}
      <section className="pt-16 bg-[#F8F8F8] px-2" id="highlight">
        <h2 className="text-3xl lg:text-4xl text-center font-bold">Highlights</h2>
        <div className="flex justify-center mb-16 pt-3">
          <div className="bg-blue-500 rounded-full w-[60px] h-[5px]" />
        </div>

        <div className="flex flex-col w-full px-2">
          {/* Highlight 1 */}
          <div className="flex flex-col items-center justify-center">
            <h3 className="text-xl md:text-2xl lg:text-4xl py-2 font-light underline text-center">
              Getting Data From Odoo To Your Power BI Desktop
            </h3>
            <p className="text-xl md:text-2xl lg:text-3xl py-2 font-light text-center w-10/12">
              Put your Connector URL and Token in connector on your Power BI Desktop.
              Click OK and Woah! you see all your Odoo tables in Power BI.
            </p>
            <div className="my-10">
              <BrowserMockup className="sm:h-[285px] sm:w-[450px] lg:h-[380px] lg:w-[600px]">
                <video className="w-full h-full" autoPlay muted loop playsInline>
                  <source src="/images/power_bi_connector/getdata1.mp4" type="video/mp4" />
                </video>
              </BrowserMockup>
            </div>
          </div>

          {/* Highlight 2 */}
          <div className="flex flex-col items-center justify-center">
            <h3 className="text-xl md:text-2xl lg:text-4xl py-2 font-light underline text-center">
              Setting scheduled refresh
            </h3>
            <p className="text-xl md:text-2xl lg:text-3xl py-2 font-light text-center w-10/12">
              Use gateway to communicate with Connector and Power BI Service.
              Setup refreshes to be done automatically at scheduled intervals
            </p>
            <div className="my-10">
              <BrowserMockup className="sm:h-[285px] sm:w-[450px] lg:h-[380px] lg:w-[600px]">
                <video className="w-full h-full" autoPlay muted loop playsInline>
                  <source src="/images/connector/publishDashboard.mp4" type="video/mp4" />
                </video>
              </BrowserMockup>
            </div>
          </div>

          {/* Highlight 3 */}
          <div className="flex flex-col items-center justify-center">
            <h3 className="text-xl md:text-2xl lg:text-3xl py-2 font-light underline text-center">
              Automatic and Manual refresh of live Dashboards
            </h3>
            <p className="text-xl md:text-2xl lg:text-3xl py-2 font-light text-center w-10/12">
              Live dashboards refreshed automatically and one click manual refresh of live dashboards.
            </p>
            <div className="my-10">
              <BrowserMockup className="sm:h-[285px] sm:w-[450px] lg:h-[380px] lg:w-[600px]">
                <video className="w-full h-full" autoPlay muted loop playsInline>
                  <source src="/images/connector/refresh.mp4" type="video/mp4" />
                </video>
              </BrowserMockup>
            </div>
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="pt-16 bg-[#F8F8F8]" id="reviews">
        <h2 className="text-3xl text-center font-bold">Reviews</h2>
        <div className="flex justify-center pt-3">
          <div className="bg-blue-500 rounded-full w-[60px] h-[5px]" />
        </div>
        <h2 className="text-xl md:text-2xl lg:text-3xl py-2 font-light text-center">
          Certified buyers personal reviews
        </h2>

        <div className="w-full bg-[#EDF2F7] rounded-t-[35px] mt-8 pt-16 flex justify-center py-10 items-center">
          <div className="w-full sm:w-[90vw] md:w-[80vw] lg:w-[70vw] flex flex-col gap-2 mx-2">
            {reviews.map((review, idx) => (
              <div key={idx} className="sm:mx-2 p-3 px-5 rounded-lg bg-white">
                <h3 className="text-lg font-medium">{review.title}</h3>
                <div className="flex w-full mb-2">
                  {[...Array(review.stars)].map((_, i) => (
                    <img key={i} src="/images/power_bi_connector/blackStar.svg" alt="star" className="w-4 h-4" />
                  ))}
                </div>
                <p className="text-sm text-[#77859B]">{review.text}</p>
                <div className="flex flex-col items-end">
                  <p className="text-md">~{review.author},</p>
                  <p className="text-xs"><i>{review.company}</i></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING COMPARISON ===== */}
      <section id="pricing" className="pb-16 pt-4 bg-[#F8F8F8]">
        <h2 className="text-3xl lg:text-4xl text-center font-bold">Power BI Advance Comparison</h2>
        <div className="flex justify-center pt-3">
          <div className="bg-blue-500 rounded-full w-[60px] h-[5px]" />
        </div>
        <div className="flex flex-wrap gap-5 items-start justify-center">
          {/* Direct Connector */}
          <div className="bg-[#3182CE] mt-5 flex rounded-lg p-5 shadow-md w-full sm:w-[280px] flex-col text-white">
            <h2 className="text-lg my-2 font-medium">Power BI Direct Connector</h2>
            <div className="py-2 flex flex-col gap-2">
              {["Lifetime Access", "Access to all data", "One click setup", "Flexible table selection", "Secure connection", "Real Time Data Refresh"].map((item) => (
                <div key={item} className="flex items-center">
                  <CheckIcon />
                  <p className="px-3">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <a className="bg-[#7BAFE0] text-sm p-2 px-4 rounded-md" href="/pricing/odoo-power-bi-direct-connector/" rel="noopener">Buy Now</a>
            </div>
          </div>

          {/* Advance Connector */}
          <div className="bg-white mt-5 flex rounded-lg p-5 shadow-md w-full sm:w-[280px] flex-col">
            <h2 className="text-lg my-2 font-medium">Power BI Advance Connector</h2>
            <div className="py-2 flex flex-col gap-2">
              <div className="flex items-center">
                <CheckIcon />
                <p className="text-[#3182CE] px-3">Everything in basic +</p>
              </div>
              {["Schedule Automatic Refresh", "Custom SQL query"].map((item) => (
                <div key={item} className="flex items-center">
                  <CheckIcon />
                  <p className="px-3">{item}</p>
                </div>
              ))}
              <div className="flex items-center">
                <CheckIcon size={22} />
                <p className="px-3">Configure Gateway &amp; Publish Dashboards</p>
              </div>
            </div>
            <div className="mt-5">
              <a className="bg-[#3182CE] text-sm text-white p-2 px-4 rounded-md" href="/products/odoo-power-bi-advanced-connector/" rel="noopener">View Product</a>
            </div>
          </div>

          {/* Custom */}
          <div className="bg-white mt-5 flex rounded-lg p-5 shadow-md w-full sm:w-[280px] flex-col">
            <h3 className="text-xl font-bold">Custom</h3>
            <h2 className="text-lg my-2 font-medium">Looking for Something Else? We can help!</h2>
            <div className="mt-5">
              <a className="bg-[#3182CE] text-sm text-white p-2 px-4 rounded-md" href="/contact-us" rel="noopener" target="_blank">Contact Us</a>
            </div>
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
    </>
  );
}