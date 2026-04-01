import { useState, useEffect } from "react";
import Link from "next/link";
import SEO from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import StarRating from "@/components/StarRating";
import {
  PRODUCTS,
  SERVICES,
  TESTIMONIALS,
  TRUSTED_COMPANIES,
  SITE_CONFIG,
} from "@/data/siteData";
import Image from "next/image";
import Testimonials from "@/components/Testimonials";
const heroSlides = [
  {
    title: "Connect Odoo with Microsoft Power BI",
    product: "Odoo Power BI Connector",
    desc: "Have readily available data in Highly Dynamic Dashboards",
    rating: 5,
    ratingCount: 97,
    image: "/images/hero/one-click-setup.jpeg",
  },
  {
    title: "Connect Odoo with Tableau",
    product: "Odoo Tableau Connector",
    desc: "Visualize your Odoo data with powerful Tableau dashboards",
    rating: 4.8,
    ratingCount: 114,
    image: "/images/hero/tableau-setup.png",
  },
  {
    title: "React with Odoo",
    product: "Odoo React Modules",
    desc: "Build modern cross-platform applications with React and Odoo",
    rating: 4.9,
    ratingCount: 45,
    image: "/images/hero/react-odoo.png",
  },
];

const typewriterTexts = [
  "Direct Connection !",
  "Realtime Data Refresh !",
  "Flexible Data Table Selection !",
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [typeText, setTypeText] = useState("");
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
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Techneith",
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/techneith-logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_CONFIG.email,
      contactType: "customer service",
    },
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
          <img
            src="/images/dotted.png"
            alt=""
            className="absolute top-0 left-0 w-64 opacity-30"
            aria-hidden="true"
          />
          <img
            src="/images/dotted.png"
            alt=""
            className="absolute bottom-0 right-0 w-64 opacity-30 rotate-180"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-inner-content mx-auto min-h-[500px] md:min-h-[600px] lg:min-h-[650px] flex flex-col md:flex-row items-center px-6 md:px-12 lg:px-20 py-16">
          {/* Left content */}
          <div className="w-full md:w-1/2 z-10 mb-10 md:mb-0">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-display leading-tight">
              {slide.title}
            </h1>

            <div className="mt-6 bg-brand-navy/80 backdrop-blur-sm rounded-xl p-5 max-w-md">
              <h2 className="text-white text-xl font-semibold">
                {slide.product}
              </h2>
              <p className="text-white/70 text-sm mt-1">{slide.desc}</p>
              <div className="mt-3">
                <StarRating
                  rating={slide.rating}
                  count={slide.ratingCount}
                  size="md"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 items-center">
              <Link
                href="/products/odoo-power-bi-direct-connector"
                className="btn-primary text-lg px-8 py-3"
              >
                Buy Now
              </Link>
              <span className="text-white/70 text-sm">
                Starting from only $499/yearly.
              </span>
            </div>

            <div className="mt-4 h-8">
              <span className="text-brand-green font-semibold typewriter-cursor">
                {typeText}
              </span>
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
              className={`w-3 h-3 rounded-full transition-all ${i === currentSlide ? "bg-white w-8" : "bg-white/40"}`}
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
              {
                title: "Odoo Connectors",
                desc: "Direct connection with Odoo. Secure and fast data transfer. ",
                gradient: "gradient-card-1",
                icon: "https://cdn-icons-png.flaticon.com/128/1824/1824953.png",
                href: "products",
              },
              {
                title: "Odoo Dashboards",
                desc: "Power BI Dashboards for interactive UI of Odoo data interpretation. Check Dashbaords",
                gradient: "gradient-card-2",
                icon: "/images/dashboard.png",
                href: "products",
              },
              {
                title: "Odoo React Modules",
                desc: "The best company to create cross platform applications between React and Odoo. Check all modules",
                gradient: "gradient-card-3",
                icon: "https://cdn-icons-png.flaticon.com/128/3393/3393920.png",
                href: "products",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`${card.gradient} rounded-xl p-6 text-white card-hover cursor-pointer`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="rounded-full bg-white p-2">
                    <img src={card.icon} alt="" className="w-8 h-8  " />
                  </div>
                  <h2 className="text-lg font-semibold">{card.title}</h2>
                </div>
                <p className="text-sm text-white/70">{card.desc}</p>
                <Link
                  href={`/${card.href}`}
                  className="duration-[300ms] mt-3 text-white border-transparent hover:border-white border-b-2 w-fit pb-2 inline-flex items-center"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashbaords powerbi */}
      <section id="dashboards">
        <div className="px-4 relative sm:px-8 md:px-12 lg:px-28 space-y-6 mt-24">
          {/* Dotted backgrounds */}
          <div className="absolute hidden sm:block -z-50 top-0 left-0">
            <Image
              loading="lazy"
              className="rotate-180"
              src="/images/dotted.png"
              alt="dotted background"
              width={200}
              height={200}
            />
          </div>
          <div className="absolute hidden sm:flex -z-50 bottom-0 right-0">
            <Image
              loading="lazy"
              src="/images/dotted.png"
              alt="dotted background"
              width={200}
              height={200}
            />
          </div>

          {/* Header */}
          <div className="space-y-3">
            <div className="flex flex-col gap-3 items-center justify-center">
              <h2 className="text-3xl drop-shadow-md sm:text-4xl lg:text-4xl uppercase text-[#1a3454] font-bold text-center">
                Power BI Dashboards
              </h2>
              <div className="h-[4px] w-[300px] rounded-full bg-[#529FF1]"></div>
            </div>

            {/* Logos row */}
            <div className="flex justify-around px-3 py-2">
              <div className="flex items-center gap-2">
                {/* Power BI Logo SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="25"
                  viewBox="0 0 630 630"
                  version="1.1"
                >
                  <defs>
                    <linearGradient
                      x1="50%"
                      y1="0%"
                      x2="50%"
                      y2="100%"
                      id="linearGradient-1"
                    >
                      <stop stopColor="#EBBB14" offset="0%"></stop>
                      <stop stopColor="#B25400" offset="100%"></stop>
                    </linearGradient>
                    <linearGradient
                      x1="50%"
                      y1="0%"
                      x2="50%"
                      y2="100%"
                      id="linearGradient-2"
                    >
                      <stop stopColor="#F9E583" offset="0%"></stop>
                      <stop stopColor="#DE9800" offset="100%"></stop>
                    </linearGradient>
                    <linearGradient
                      x1="50%"
                      y1="0%"
                      x2="50%"
                      y2="100%"
                      id="linearGradient-5"
                    >
                      <stop stopColor="#F9E68B" offset="0%"></stop>
                      <stop stopColor="#F3CD32" offset="100%"></stop>
                    </linearGradient>
                  </defs>
                  <g
                    id="PBI-Logo"
                    stroke="none"
                    strokeWidth="1"
                    fill="none"
                    fillRule="evenodd"
                  >
                    <g id="Group" transform="translate(77.500000, 0.000000)">
                      <rect
                        id="Rectangle"
                        fill="url(#linearGradient-1)"
                        x="256"
                        y="0"
                        width="219"
                        height="630"
                        rx="26"
                      ></rect>
                      <path
                        d="M346,604 L346,630 L320,630 L153,630 C138.640597,630 127,618.359403 127,604 L127,183 C127,168.640597 138.640597,157 153,157 L320,157 C334.359403,157 346,168.640597 346,183 L346,604 Z"
                        fill="url(#linearGradient-2)"
                        fillRule="evenodd"
                      ></path>
                      <path
                        d="M219,604 L219,630 L193,630 L26,630 C11.6405965,630 0,618.359403 0,604 L0,341 C0,326.640597 11.6405965,315 26,315 L193,315 C207.359403,315 219,326.640597 219,341 L219,604 Z"
                        id="Combined-Shape"
                        fill="url(#linearGradient-5)"
                      ></path>
                    </g>
                  </g>
                </svg>
                <h1 className="text-2xl font-semibold">Power&nbsp;BI</h1>
              </div>

              {/* Odoo Logo SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 600 191"
                width="80"
                height="30"
              >
                <circle cx="527.5" cy="118.4" r="72.4" fill="#888"></circle>
                <path
                  d="M527.5 161.1c23.6 0 42.7-19.1 42.7-42.7s-19.1-42.7-42.7-42.7-42.7 19.1-42.7 42.7 19.1 42.7 42.7 42.7z"
                  fill="#fff"
                ></path>
                <circle cx="374" cy="118.4" r="72.4" fill="#888"></circle>
                <path
                  d="M374 161.1c23.6 0 42.7-19.1 42.7-42.7S397.6 75.7 374 75.7s-42.7 19.1-42.7 42.7 19.1 42.7 42.7 42.7z"
                  fill="#fff"
                ></path>
                <path
                  d="M294.9 117.8v.6c0 40-32.4 72.4-72.4 72.4s-72.4-32.4-72.4-72.4S182.5 46 222.5 46c16.4 0 31.5 5.5 43.7 14.6V14.4A14.34 14.34 0 0 1 280.6 0c7.9 0 14.4 6.5 14.4 14.4v102.7c0 .2 0 .5-.1.7z"
                  fill="#888"
                ></path>
                <circle cx="222.5" cy="118.4" r="42.7" fill="#fff"></circle>
                <circle cx="72.4" cy="118.2" r="72.4" fill="#9c5789"></circle>
                <circle cx="71.7" cy="118.5" r="42.7" fill="#fff"></circle>
              </svg>
            </div>

            <h3 className="text-center text-xl text-gray-700">
              Plug &apos;n&apos; Play — Power BI dashboards for your Odoo
            </h3>

            <div>
              <p className="text-justify sm:text-center text-xl text-gray-700">
                Techneith specializes in developing{" "}
                <span className="font-bold text-gray-800">
                  custom Power BI dashboards
                </span>{" "}
                that are suited to an organization&apos;s specific goals and
                objectives. Our professionals can assist you in designing and
                implementing dashboards that deliver{" "}
                <span className="font-bold text-gray-800">
                  vital information and revitalize your business strategy
                </span>
              </p>
            </div>
          </div>

          {/* Features grid */}
          <div className="grid gap-14 items-center justify-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-6">
            <div className="lg:col-span-2 grid px-6 gap-10 justify-center sm:grid-cols-1 md:grid-cols-3">
              {/* Plug n Play */}
              <div className="flex flex-col items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="70px"
                  width="70px"
                  viewBox="0 0 512 512"
                >
                  <circle
                    style={{ fill: "#324A5E" }}
                    cx="256"
                    cy="256"
                    r="256"
                  />
                  <path
                    style={{ fill: "#2B3B4E" }}
                    d="M266.924,511.755c61.828-2.624,122.887-27.529,170.094-74.736c51.512-51.512,76.481-119.517,74.909-187.016L411.152,149.226l-17.367,30.184l-30.184-30.184L241.526,263.004L127.748,149.226l38.609,168.26l-17.958,75.745L266.924,511.755z"
                  />
                  <rect
                    x="148.394"
                    y="256.827"
                    style={{ fill: "#FFD15D" }}
                    width="215.195"
                    height="136.395"
                  />
                  <rect
                    x="256"
                    y="256.827"
                    style={{ fill: "#F9B54C" }}
                    width="107.606"
                    height="136.395"
                  />
                  <polygon
                    style={{ fill: "#F9B54C" }}
                    points="175.299,256.827 148.399,256.827 100.848,149.226 127.748,149.226"
                  />
                  <polygon
                    style={{ fill: "#F4A200" }}
                    points="336.701,256.827 363.601,256.827 411.152,149.226 384.252,149.226"
                  />
                  <rect
                    x="148.394"
                    y="149.221"
                    style={{ fill: "#F4A200" }}
                    width="215.195"
                    height="107.606"
                  />
                  <rect
                    x="256"
                    y="149.221"
                    style={{ fill: "#DD8F05" }}
                    width="107.606"
                    height="107.606"
                  />
                </svg>
                <h3 className="text-2xl pt-2 text-gray-800 font-normal">
                  Plug &apos;n&apos; Play
                </h3>
                <p className="text-gray-600 text-center sm:text-left text-md">
                  <span className="font-semibold drop-shadow-sm text-gray-800">
                    Integrate ODOO data automatically
                  </span>{" "}
                  through our Power-BI dashboard and see various key trends
                  through our{" "}
                  <span className="font-semibold text-gray-800 drop-shadow-sm">
                    Unique KPI&apos;s
                  </span>
                </p>
              </div>

              {/* Real-time updates */}
              <div className="flex flex-col items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="70px"
                  width="70px"
                  viewBox="0 0 512 512"
                >
                  <circle
                    style={{ fill: "#FFD15D" }}
                    cx="256"
                    cy="256"
                    r="256"
                  />
                  <path
                    style={{ fill: "#F9B54C" }}
                    d="M180.06,416.927l94.405,94.405c128.374-9.151,230.574-112.947,237.194-242.005L325.761,83.43l-58.737,186.32l-86.966-86.966l-8.713,5.289v81.303l-11.885,16.293l104.726,104.726l-70.821,3.06L180.06,416.927z"
                  />
                  <polygon
                    style={{ fill: "#475D72" }}
                    points="265.866,379.389 265.866,292.716 246.134,292.716 246.134,379.389 186.589,379.389 186.589,395.345 325.411,395.345 325.411,379.389"
                  />
                  <polygon
                    style={{ fill: "#324A5E" }}
                    points="325.411,379.389 265.866,379.389 265.866,292.716 255.426,292.716 255.426,395.345 325.411,395.345"
                  />
                  <rect
                    x="232.744"
                    y="269.464"
                    style={{ fill: "#31BAFD" }}
                    width="46.508"
                    height="46.508"
                  />
                  <rect
                    x="255.431"
                    y="269.464"
                    style={{ fill: "#2B9ED8" }}
                    width="23.828"
                    height="46.508"
                  />
                  <rect
                    x="166.547"
                    y="187.009"
                    style={{ fill: "#475D72" }}
                    width="9.416"
                    height="69.06"
                  />
                  <rect
                    x="186.234"
                    y="83.437"
                    style={{ fill: "#324A5E" }}
                    width="139.523"
                    height="162.771"
                  />
                  <rect
                    x="255.431"
                    y="83.437"
                    style={{ fill: "#2B3B4E" }}
                    width="70.335"
                    height="162.771"
                  />
                  <path
                    style={{ fill: "#2B3B4E" }}
                    d="M175.475,195.119h-8.425c-3.801,0-6.884-3.082-6.884-6.884v-0.326c0-3.801,3.082-6.884,6.884-6.884h8.425c3.801,0,6.884,3.082,6.884,6.884v0.326C182.36,192.038,179.278,195.119,175.475,195.119z"
                  />
                  <rect
                    x="336.024"
                    y="187.009"
                    style={{ fill: "#324A5E" }}
                    width="9.416"
                    height="69.06"
                  />
                  <path
                    style={{ fill: "#2B3B4E" }}
                    d="M336.525,195.119h8.425c3.801,0,6.884-3.082,6.884-6.884v-0.326c0-3.801-3.082-6.884-6.884-6.884h-8.425c-3.801,0-6.884,3.082-6.884,6.884v0.326C329.642,192.038,332.722,195.119,336.525,195.119z"
                  />
                  <path
                    style={{ fill: "#2B3B4E" }}
                    d="M352.539,285.668H159.461v-25.471c0-11.619,9.419-21.039,21.039-21.039h151.002c11.619,0,21.039,9.419,21.039,21.039v25.471H352.539z"
                  />
                  <path
                    style={{ fill: "#1D2C3A" }}
                    d="M352.539,260.199c0-11.619-9.419-21.039-21.039-21.039h-76.074v46.508h97.113V260.199z"
                  />
                  <circle
                    style={{ fill: "#324A5E" }}
                    cx="190.181"
                    cy="408.514"
                    r="13.164"
                  />
                  <circle
                    style={{ fill: "#2B3B4E" }}
                    cx="321.819"
                    cy="408.514"
                    r="13.164"
                  />
                  <circle
                    style={{ fill: "#324A5E" }}
                    cx="256"
                    cy="408.514"
                    r="13.164"
                  />
                  <path
                    style={{ fill: "#2B3B4E" }}
                    d="M256,395.345c-0.193,0-0.383,0.021-0.574,0.029v26.271c0.191,0.009,0.381,0.029,0.574,0.029c7.271,0,13.164-5.894,13.164-13.164C269.164,401.239,263.271,395.345,256,395.345z"
                  />
                </svg>
                <h3 className="text-2xl pt-2 text-center text-gray-800 font-normal">
                  Real-time updates
                </h3>
                <p className="text-gray-600 text-center sm:text-left text-md">
                  No need to integrate new data again &amp; again ,{" "}
                  <span className="font-semibold text-gray-800 drop-shadow-sm">
                    just press the refresh button
                  </span>{" "}
                  voila!
                </p>
              </div>

              {/* Cost-effective */}
              <div className="flex flex-col items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="70px"
                  width="70px"
                  viewBox="0 0 512 512"
                >
                  <circle
                    style={{ fill: "#E6F3FF" }}
                    cx="256"
                    cy="256"
                    r="256"
                  />
                  <path
                    style={{ fill: "#CFDBE6" }}
                    d="M261.015,511.936c111.557-2.145,205.627-75.643,238.485-176.757L275.54,111.218l-28.877,23.678l-13.495,13.946l93.193,93.193l-225.728,82.239l82.029,82.029l-15.781,11.498L261.015,511.936z"
                  />
                  <path
                    style={{ fill: "#FF6472" }}
                    d="M293.812,177.304h-73.487c-47.99,0-88.797,30.679-103.931,73.487h-15.762v73.487h15.762c9.018,25.507,27.153,46.702,50.488,59.673v33.856h46.764v-20.263c2.212,0.133,4.436,0.221,6.68,0.221h73.487v20.042h46.764v-30.448c37.492-17.594,63.466-55.667,63.466-99.823l0,0C404.042,226.656,354.69,177.304,293.812,177.304z"
                  />
                  <path
                    style={{ fill: "#C75163" }}
                    d="M293.812,177.305h-37.81v220.457h37.81v20.042h46.764v-30.448c37.492-17.594,63.466-55.667,63.466-99.823l0,0C404.042,226.656,354.69,177.305,293.812,177.305z"
                  />
                  <circle
                    style={{ fill: "#804000" }}
                    cx="165.219"
                    cy="269.153"
                    r="10.021"
                  />
                  <path
                    style={{ fill: "#C75163" }}
                    d="M183.584,226.295v-73.487c0,0,66.805,22.268,73.487,73.487H183.584z"
                  />
                  <circle
                    style={{ fill: "#F9B54C" }}
                    cx="256"
                    cy="131.879"
                    r="28.444"
                  />
                  <path
                    style={{ fill: "#F4A200" }}
                    d="M284.446,131.879c0-15.71-12.734-28.444-28.444-28.444v56.889C271.712,160.323,284.446,147.589,284.446,131.879z"
                  />
                </svg>
                <h3 className="text-2xl pt-2 text-gray-800 font-normal">
                  Cost - effective
                </h3>
                <p className="text-gray-600 text-center sm:text-left text-md">
                  <span className="font-semibold text-gray-800 drop-shadow-sm">
                    Techneith&apos;s dashboard are cost effective
                  </span>{" "}
                  when compared with other organization&apos;s selling
                  dashboard.
                </p>
              </div>
            </div>

            {/* MacBook video */}
            <div className="flex justify-center">
              <div className="computer">
                <div id="gif">
                  <video preload="none" autoPlay playsInline loop muted>
                    <source
                      src="/images/dashboards/dashboard-info.mp4"
                      type="video/mp4"
                    />
                  </video>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div
            id="dashboarddisplaybutton"
            className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-8"
          >
            <a
              className="flex justify-center gap-2 border py-1 px-6 rounded-md border-[#529FF1] hover:underline"
              href="#contacts"
            >
              <Image
                loading="lazy"
                className="h-[30px] block w-auto"
                src="/images/dashboards/chatroom.png"
                alt="chat with us"
                width={30}
                height={30}
              />
              <p className="text-md text-center text-[#529FF1] font-semibold">
                Chat with our experts
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Cards section */}
      <div>
        <div className="flex flex-col gap-3 items-center justify-center mt-12">
          <h2 className="text-3xl drop-shadow-md text-[#1a3454] font-bold text-center">
            Odoo Popular Services
          </h2>
          <div className="h-[4px] w-[100px] rounded-full bg-[#529FF1]"></div>
        </div>
        <div className="flex z-200 flex-col md:flex-row m-auto justify-center mt-4 gap-4 w-full items-center py-2 px-2">
          <div className="shadow-xl rounded-lg px-8 py-8 mx-4 flex flex-col justify-center items-center">
            <Image
              src="/images/service/innovation.png"
              width={80}
              height={80}
              alt="Odoo Implementation"
            />
            <div className="flex flex-col justify-center items-center">
              <h3 className="text-[#1a3454] text-lg text-center mt-4 py-2 font-semibold">
                Odoo Implementation
              </h3>
            </div>
          </div>
          <div className="shadow-xl rounded-lg px-8 py-8 mx-4 flex flex-col justify-center items-center">
            <Image
              src="/images/service/contact1.png"
              width={80}
              height={80}
              alt="Odoo Consultancy"
            />
            <div className="flex flex-col justify-center items-center">
              <h3 className="text-[#1a3454] text-lg text-center mt-4 py-2 font-semibold">
                Odoo Consultancy
              </h3>
            </div>
          </div>
          <div className="shadow-xl rounded-lg px-8 py-8 mx-4 flex flex-col justify-center items-center">
            <Image
              src="/images/service/contact3.png"
              width={80}
              height={80}
              alt="Odoo Integration"
            />
            <div className="flex flex-col justify-center items-center">
              <h3 className="text-[#1a3454] text-lg text-center mt-4 py-2 font-semibold">
                Odoo Integration
              </h3>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row m-auto justify-center mt-4 gap-4 w-full items-center py-2 px-2">
          <div className="shadow-xl rounded-lg px-8 py-8 mx-4 flex flex-col justify-center items-center">
            <Image
              src="/images/react.png"
              width={80}
              height={80}
              alt="React Implementation with Odoo"
            />
            <div className="flex flex-col justify-center items-center">
              <h3 className="text-[#1a3454] text-lg text-center mt-4 py-2 font-semibold">
                React Implementation with
                <br />
                Odoo
              </h3>
            </div>
          </div>
          <div className="shadow-xl rounded-lg px-8 py-8 mx-4 flex flex-col justify-center items-center">
            <Image
              src="/images/service/paint.png"
              width={80}
              height={80}
              alt="Odoo Custom Modules"
            />
            <div className="flex flex-col justify-center items-center">
              <h3 className="text-[#1a3454] text-lg text-center mt-4 py-2 font-semibold">
                Odoo Custom Modules
              </h3>
            </div>
          </div>
        </div>
      </div>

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
                    <video preload="none" autoPlay playsInline loop muted>
                      <source src={bestSeller.video} type="video/mp4" />
                    </video>
                    {/* <img src={bestSeller.image} alt={bestSeller.name} className="max-h-[250px] object-contain" /> */}
                  </div>
                </div>
              </div>

              {/* Product info */}
              <div className="w-full lg:w-1/2">
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                  <div className="h-1 w-32 bg-brand-blue rounded-full mb-6" />
                  <p className="text-lg">
                    Build <strong>Interactive Dashboards</strong> with{" "}
                    <strong>Odoo Data</strong>
                  </p>

                  <div className="flex items-center gap-4 mt-4">
                    <StarRating
                      rating={bestSeller.rating}
                      count={bestSeller.ratingCount}
                      size="md"
                    />
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        stroke-width="0"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                        className="relative z-20 -mt-px h-3 w-3"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path>
                      </svg>
                      {bestSeller.users} users
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {bestSeller.features.slice(0, 3).map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-3 text-sm text-gray-700"
                      >
                        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue text-xs">
                          ✓
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/products/${bestSeller.slug}`}
                    className="btn-primary mt-8 inline-block"
                  >
                    Buy Now
                  </Link>
                  <p className="text-sm text-gray-500 mt-2">
                    Starting from only ${bestSeller.price}/yearly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== TRUSTED BY ===== */}
      <div className="container w-full mx-auto flex flex-col gap-y-3 text-secondary lg:gap-y-6">
        <p className="text-center text-sm font-medium lg:text-base">
          Trusted by
        </p>
        <ul className="mx-auto flex max-w-[790px] flex-wrap justify-center gap-x-5 gap-y-4 lg:gap-x-9 lg:gap-y-5">
          <li className="opacity-60 dark:opacity-80 lg:flex lg:items-center lg:justify-center">
            <a href="#">
              <Image
                loading="lazy"
                className="grayscale max-w-[60px] sm:max-w-[80px] lg:max-w-[100px] xl:max-w-[120px]"
                alt="Tetracube"
                src="/images/client-logos/15-tetracube.png"
                width={120}
                height={60}
              />
            </a>
          </li>
          <li className="opacity-60 dark:opacity-80 lg:flex lg:items-center lg:justify-center">
            <a href="#">
              <Image
                loading="lazy"
                className="grayscale max-w-[60px] sm:max-w-[80px] lg:max-w-[100px] xl:max-w-[120px]"
                alt="Spice King Gourment"
                src="/images/client-logos/7-spice-king-gourmet.png"
                width={120}
                height={60}
              />
            </a>
          </li>
          <li className="opacity-60 transition hover:opacity-100 dark:opacity-80 lg:flex lg:items-center lg:justify-center">
            <a href="#">
              <Image
                loading="lazy"
                className="grayscale max-w-[60px] sm:max-w-[80px] lg:max-w-[100px] xl:max-w-[120px]"
                alt="Fennec Apartments"
                src="/images/client-logos/4-fennec-apartments.png"
                width={120}
                height={60}
              />
            </a>
          </li>
          <li className="opacity-60 transition hover:opacity-100 dark:opacity-80 lg:flex lg:items-center lg:justify-center">
            <a href="/customers/myfitnesspal">
              <Image
                loading="lazy"
                className="grayscale max-w-[60px] sm:max-w-[80px] lg:max-w-[100px] xl:max-w-[120px]"
                alt="Hexabt"
                src="/images/client-logos/3-hexabt.png"
                width={120}
                height={60}
              />
            </a>
          </li>
          <li className="opacity-60 dark:opacity-80 lg:flex lg:items-center lg:justify-center">
            <a href="#">
              <Image
                loading="lazy"
                className="grayscale max-w-[60px] sm:max-w-[80px] lg:max-w-[100px] xl:max-w-[120px]"
                alt="Fitmedic"
                src="/images/client-logos/16-fitomedic.png"
                width={120}
                height={60}
              />
            </a>
          </li>
          <li className="opacity-60 transition hover:opacity-100 dark:opacity-80 lg:flex lg:items-center lg:justify-center">
            <a href="/customers/attentive">
              <Image
                loading="lazy"
                className="grayscale max-w-[60px] sm:max-w-[80px] lg:max-w-[100px] xl:max-w-[120px]"
                alt="Finnbaum Analyzer"
                src="/images/client-logos/17-finnbaum-analyzer.png"
                width={120}
                height={60}
              />
            </a>
          </li>
          <li className="opacity-60 dark:opacity-80 lg:flex lg:items-center lg:justify-center">
            <a href="#">
              <Image
                loading="lazy"
                className="grayscale max-w-[60px] sm:max-w-[80px] lg:max-w-[100px] xl:max-w-[120px]"
                alt="Buck Gardner"
                src="/images/client-logos/buck_gardner.jpeg"
                width={120}
                height={60}
              />
            </a>
          </li>
        </ul>
      </div>

      {/* ===== Odoo Products ===== */}
      <section
        id="products"
        className="flex items-center justify-center w-full"
      >
        <div className="flex flex-col gap-5 md:mt-[180px] lg:mt-0 xl:mt-16 items-center px-5 mt-16 lg:px-10 md:px-20 relative h-full w-full max-w-inner-content">
          <div className="flex flex-col gap-3 sm:flex-row w-full justify-between">
            <div className="flex flex-col gap-3 justify-center items-center md:items-start md:justify-start">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1a3454] font-bold text-left">
                Odoo Products
              </h2>
              <h3 className="text-left text-gray-700 text-center md:text-left">
                Engage with powerful, fast and Efficient products based on Odoo.
              </h3>
            </div>
            <div className="flex items-end justify-center sm:justify-end">
              <a
                href="/products"
                className="text-white text-lg md:text-xl py-2 px-3 bg-[#1a3454] rounded-md"
              >
                All Products →
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-center flex-wrap sm:flex-row h-full place-items-center w-full gap-5 lg:gap-5 sm:px-4 mt-5">
            {/* Product Card 1 */}
            <div className="relative flex w-full max-w-xs flex-col overflow-hidden shadow-box rounded-lg border border-gray-100 bg-white hover:scale-105 ease-out duration-300">
              <a
                className="relative mx-3 mt-3 flex h-60 overflow-hidden rounded-xl"
                href="/products/odoo-power-bi-direct-connector"
              >
                <img
                  className="object-contain"
                  src="https://techneith.com/static/images/power_bi_connector/biconnectorillustration.jpeg"
                  style={{ height: "inherit", width: "inherit" }}
                  alt="Odoo Power BI Direct Connector"
                />
              </a>
              <div className="mt-4 px-5 pb-5">
                <a href="/products/odoo-power-bi-direct-connector">
                  <h5 className="text-xl tracking-tight text-slate-900">
                    Odoo Power BI Direct Connector
                  </h5>
                </a>
                <div className="mt-2 mb-5 flex items-center justify-between">
                  <p>
                    <span className="text-3xl font-bold text-slate-900">
                      $499
                    </span>
                  </p>
                  <div className="flex flex-col justify-center gap-2 items-end">
                    <div className="flex items-center">
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="mr-2 ml-3 rounded bg-yellow-200 px-2.5 py-0.5 text-xs font-semibold">
                        362
                      </span>
                    </div>
                    <div className="flex mx-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-2 h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <span className="font-semibold">1129</span>
                    </div>
                  </div>
                </div>
                <a
                  href="/products/odoo-power-bi-direct-connector"
                  className="flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
                >
                  Buy Now
                </a>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="relative flex w-full max-w-xs flex-col overflow-hidden shadow-box rounded-lg border border-gray-100 bg-white hover:scale-105 ease-out duration-300">
              <a
                className="relative mx-3 mt-3 flex h-60 overflow-hidden rounded-xl"
                href="/products/tableau-direct-connector"
              >
                <img
                  className="object-contain"
                  src="https://techneith.com/static/images/tableau_direct_connector/tableauillustrator.jpeg"
                  style={{ height: "inherit", width: "inherit" }}
                  alt="Tableau Odoo Direct Connector"
                />
              </a>
              <div className="mt-4 px-5 pb-5">
                <a href="/products/tableau-direct-connector">
                  <h5 className="text-xl tracking-tight text-slate-900">
                    Tableau Odoo Direct Connector
                  </h5>
                </a>
                <div className="mt-2 mb-5 flex items-center justify-between">
                  <p>
                    <span className="text-3xl font-bold text-slate-900">
                      $1440
                    </span>
                  </p>
                  <div className="flex flex-col justify-center gap-2 items-end">
                    <div className="flex items-center">
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <svg
                        aria-hidden="true"
                        className="h-5 w-5 text-yellow-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="mr-2 ml-3 rounded bg-yellow-200 px-2.5 py-0.5 text-xs font-semibold">
                        114
                      </span>
                    </div>
                    <div className="flex mx-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-2 h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <span className="font-semibold">312</span>
                    </div>
                  </div>
                </div>
                <a
                  href="/products/tableau-direct-connector"
                  className="flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
                >
                  Buy Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <Testimonials />

      {/* What sets us apart section */}
      <div className="flex flex-col w-full justify-center items-center py-[70px] pb-1 mt-12">
        <div className="w-4/5 flex flex-col justify-center items-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1a3454] font-bold text-center">
            What Sets Us Apart
          </h2>
          <div className="flex flex-col md:flex-row justify-between w-full items-center py-8">
            <div className="img-responsive md:w-3/5">
              <img
                loading="lazy"
                className="my-10 inline-block w-[95%]"
                src="/images/power_bi_connector/top3images2.png"
                alt="powerbi"
              />
            </div>
            <div className="flex flex-col md:w-2/5 text-[#000] text-lg text-center">
              <p>
                Techneith has a specialization in delivering custom dashboards
                to view{" "}
                <a
                  className="underline text-gray-900 px-1 font-semibold"
                  href="https://www.odoo.com/"
                >
                  Odoo ERP
                </a>{" "}
                reports precisely. -
              </p>
              <ul className="text-base py-6 text-center gap-2 list-disc">
                <li className="mb-4">
                  &apos;Simplifying complexities&apos;- Build easier paths for
                  complex task
                </li>
                <li className="mb-2">
                  Work on innovative ideas and projects to make the Odoo
                  community capable of dealing with the latest technology
                </li>
                <li className="mb-2">
                  Specialized team for every Odoo domain, we at Techneith
                  provide React.js services on Odoo that result in faster
                  rendering and manipulation of data.
                </li>
              </ul>
              <div className="flex flex-col justify-center items-center text-center">
                <a
                  href="/contact-us/"
                  className="bg-[#1a3454] text-base px-6 py-2 rounded-lg shadow-2xl text-white w-fit"
                >
                  Get Custom Dashboard
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blogs section */}
      <section className="flex flex-col w-full items-center justify-center mt-12">
        <div className="flex flex-col gap-3 sm:flex-row justify-between w-4/5">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1a3454] font-bold text-left">
              Latest Updates
            </h2>
            <h3 className="text-left text-gray-700">
              Check out latest updates by Techneith
            </h3>
          </div>
          <div className="flex items-end justify-start sm:justify-end">
            <a
              href="/blogs"
              className="text-white text-lg md:text-xl py-2 px-3 bg-[#1a3454] rounded-md"
            >
              All Blogs →
            </a>
          </div>
        </div>

        <div className="site__wrapper px-4 md:px-2">
          {/* Blog Card 1 - Tall card spanning 2 rows */}
          <div className="grid-blog">
            <div id="blog-card" className="card__image">
              <img
                src="https://techneith.com/media/images/blogs/Hire.png"
                alt="hire odoo developers"
              />
              <div className="card__overlay card__overlay--indigo">
                <div className="card__overlay-content">
                  <ul className="card__meta">
                    <li>698 views</li>
                    <li>5 min read</li>
                  </ul>
                  <a
                    href="/blogs/hire-odoo-developers/"
                    className="card__title"
                  >
                    Odoo Hire Odoo Developers
                  </a>
                  <ul className="card__meta card__meta--last">
                    <li>
                      <a href="https://www.odoo.com/">Odoo</a>
                    </li>
                    <li>
                      <a href="https://www.odoo.com/">Hire Odoo</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Card 2 */}
          <div className="grid-blog">
            <div className="card__image">
              <img
                src="https://techneith.com/media/images/embedding-react-in-odoo_EOBcMks.png"
                alt="can we add react in odoo blog"
              />
              <div className="card__overlay card__overlay--blue">
                <div className="card__overlay-content">
                  <ul className="card__meta">
                    <li>1353 views</li>
                    <li>5 mins read</li>
                  </ul>
                  <a
                    href="/blogs/can-we-add-react-in-odoo/"
                    className="card__title"
                  >
                    Can we add React in Odoo?
                  </a>
                  <ul className="card__meta card__meta--last">
                    <li>
                      <a href="https://react.dev/">React</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Card 3 */}
          <div className="grid-blog">
            <div className="card__image">
              <img
                src="/images/power_bi_connector/top3images2.png"
                alt="power bi dashboards with odoo"
              />
              <div className="card__overlay card__overlay--indigo">
                <div className="card__overlay-content">
                  <ul className="card__meta">
                    <li>2156 views</li>
                    <li>6 mins read</li>
                  </ul>
                  <a
                    href="/blogs/power-bi-dashboards-for-odoo-data/"
                    className="card__title"
                  >
                    Power BI Dashboards for Odoo Data
                  </a>
                  <ul className="card__meta card__meta--last">
                    <li>
                      <a href="https://www.microsoft.com/">Microsoft</a>
                    </li>
                    <li>
                      <a href="https://www.microsoft.com/en-us/power-platform/products/power-bi/">
                        PowerBI
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Card 4 */}
          <div className="grid-blog">
            <div className="card__image">
              <img
                src="/images/power_bi_connector/biconnectorillustration.jpeg"
                alt="Connecting Odoo with Power BI"
              />
              <div className="card__overlay card__overlay--indigo">
                <div className="card__overlay-content">
                  <ul className="card__meta">
                    <li>1526 views</li>
                    <li>3 mins read</li>
                  </ul>
                  <a
                    href="https://medium.com/@techneith/connecting-power-bi-with-odoo-erp-a95cc574ab60"
                    className="card__title"
                  >
                    Connecting Power BI with Odoo | Medium
                  </a>
                  <ul className="card__meta card__meta--last">
                    <li>
                      <a href="https://medium.com/">Medium</a>
                    </li>
                    <li>Odoo-PowerBI</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Card 5 */}
          <div className="grid-blog">
            <div className="card__image">
              <img
                src="/images/products/er-diagram/nestedrelation.png"
                alt="effective ways to use odoo erp"
              />
              <div className="card__overlay card__overlay--blue">
                <div className="card__overlay-content">
                  <ul className="card__meta">
                    <li>1235 views</li>
                    <li>6 mins read</li>
                  </ul>
                  <a
                    href="/blogs/12-effective-ways-to-represent-data-in-odoo-erp/"
                    className="card__title"
                  >
                    12 Effective ways to represent data in Odoo ERP
                  </a>
                  <ul className="card__meta card__meta--last">
                    <li>ERP</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
