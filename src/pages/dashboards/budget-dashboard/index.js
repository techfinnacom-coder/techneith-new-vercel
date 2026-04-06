import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import SEO from "@/components/SEO";

function BrowserMockup({ children, className = "" }) {
  return (
    <div className={`flex flex-col ${className}`}>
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

function CheckSVG() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="#2BBD6E" height="25" viewBox="0 96 960 960" width="25">
      <path d="M378 810 154 586l43-43 181 181 384-384 43 43-427 427Z" />
    </svg>
  );
}

function LazyIframe({ src, title }) {
  const [show, setShow] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setShow(true); },
      { rootMargin: "200px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full h-full">
      {show ? (
        <iframe
          className="w-full h-full"
          src={src}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; gyroscope; web-share"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-500">
          Loading preview...
        </div>
      )}
    </div>
  );
}

const features = [
  { icon: "M238.99 311.35L189.99 563.42 442.06 612.42 491.06 360.35z", label: "Combination of Budget and Sales" },
  { icon: "M120 216h330v330H120V216Zm60 59v188Zm330-59h330v330H510V216Zm83 59v188ZM120 606h330v330H120V606Zm60 81v189Zm465-81h60v135h135v60H705v135h-60V801H510v-60h135V606Zm-75-330v210h210V276H570Zm-390 0v210h210V276H180Zm0 390v210h210V666H180Z", label: "Customized Dashboards" },
  { icon: "M604 936V811H450V401h-93v130H80V216h277v125h247V216h276v315H604V401h-94v350h94V621h276v315H604ZM140 276v195Zm524 405v195Zm0-405v195Zm0 195h156V276H664v195Zm0 405h156V681H664v195ZM140 471h157V276H140v195Z", label: "Real-Time Data" },
];

const prerequisites = [
  "Product Product", "Product template", "Product category", "Sale Order",
  "Sales order line", "Account move", "Account move line",
  "Sale order line invoice rel", "Res company", "Cross budget lines",
  "Account budget post",
];

const kpis = [
  { name: "Net Income", desc: "Net income is the amount of accounting profit a company has left over after paying off all its expenses." },
  { name: "COGS", desc: "Cost of goods sold (COGS) also known as 'cost of sales' is the cost of acquiring or manufacturing the products that a company sells during a period." },
  { name: "EBITDA", desc: "EBITDA stands for earning before interest, tax, depreciation and amortization. As the name suggests it is a measure of a company's overall financial performance and is used as an alternative to the net income in some circumstances." },
];

const slicers = [
  { name: "Company", desc: "This slicer will affect the whole dashboard and apply the filter of the company as selected. Multiple companies can be selected at a time." },
  { name: "Sales Month", desc: "This slicer will apply a month filter on total sales, top selling product, sales by sale representative and top selling product category. Multiple selections are allowed." },
  { name: "Budget Month", desc: "This slicer will apply a month filter on Net Income, COGS and EBITDA and reflect these terms on the basis of month selected. The budget month is based on the date arrived from the budget module. Multiple selections are allowed." },
  { name: "Sales Rep", desc: "This slicer will affect the top selling product, sales by sale representative and top selling product category on the basis of the representative selected in the slicer. It allows selecting multiple representatives at a time." },
];

const LIVE_PREVIEW_URL = "https://app.powerbi.com/view?r=eyJrIjoiMGFkYzEzN2MtNzAzMi00YTliLWI4ZjktYWI0NjhkOTFmZWYxIiwidCI6ImI2NzFmYmQxLWUyOTItNDVlZS05MGM2LTgzNjg3MzFlOTFiOCJ9";

export default function BudgetDashboard() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Budget Sales Dashboard for Odoo",
    description: "Plug and Play Power BI Dashboard to make Sales and Budget understanding easier. Includes Net Income, COGS, EBITDA KPIs with real-time data from Odoo.",
    image: "https://techneith.com/images/dashboards/budget-dashboard.png",
    brand: { "@type": "Brand", name: "Techneith" },
    offers: {
      "@type": "Offer",
      price: 1100,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <SEO
        title="Budget Sales Dashboard - Odoo Power BI"
        description="Plug and Play Power BI Budget Sales Dashboard for Odoo. Includes Net Income, COGS, EBITDA KPIs with customizable slicers and real-time data refresh."
        canonical="/dashboards/budget-dashboard"
        ogType="product"
        structuredData={structuredData}
      />

      {/* ===== HERO ===== */}
      <section className=" relative overflow-hidden">
        {/* Background SVG shapes */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />

        <div className="w-full justify-center items-center grid grid-cols-1 lg:grid-cols-7 xl:grid-cols-3 py-6 gap-6 xl:px-10">
          {/* Left — Video + Title */}
          <div className="lg:col-span-4 xl:col-span-2 space-y-8">
            <div className="space-y-3 px-5">
              <h1 className="text-center text-3xl lg:text-5xl text-[#1a3454] font-bold">
                Budget Sales Dashboard
              </h1>
              <p className="text-md lg:text-lg tracking-wider text-center text-gray-600">
                Plug &apos;n&apos; Play Dashboard to make Sales and Budget understanding easier
              </p>
            </div>
            <div className="px-3 xl:px-20">
              <BrowserMockup>
                <video autoPlay muted loop playsInline preload="none">
                  <source src="/images/dashboards/budget-sale.mp4" type="video/mp4" />
                </video>
              </BrowserMockup>
            </div>
          </div>

          {/* Right — Features + Pricing */}
          <div className="w-full lg:col-span-3 xl:col-span-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 px-5 xl:pr-24 gap-4">
            {/* Features */}
            <div className="flex flex-col justify-center">
              <h2 className="text-center text-[#1a3454] text-2xl lg:text-3xl font-semibold">Features</h2>
              <div className="pt-1 py-2 flex flex-col gap-2">
                {features.map((f) => (
                  <div key={f.label} className="border bg-white flex items-center shadow-md rounded-md w-full py-2 px-5">
                    <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 96 960 960" width="20">
                      <path d={f.icon} />
                    </svg>
                    <span className="ml-3">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Card */}
            <div className="border bg-white shadow-md justify-center rounded-md flex w-full flex-col py-2 px-5">
              <div className="flex justify-between items-end text-4xl border-b-2 pb-2">
                <h3 className="text-2xl px-2 text-[#1a3454] font-semibold">Pay Once</h3>
                <div className="flex items-start">
                  <span className="text-[#1a3454] mt-1 text-lg">$</span>
                  <span className="font-semibold text-[#1a3454] text-4xl">1100</span>
                </div>
              </div>

              <div className="py-4 space-y-1">
                <p className="flex items-center gap-2"><CheckSVG /> Free installation</p>
                <p className="flex items-center gap-2"><CheckSVG /> Free 6 months support</p>
                <p className="flex items-center gap-2"><CheckSVG /> Lifetime Access</p>
                <p className="flex font-semibold justify-center text-gray-800 pt-2 text-sm">
                  Must Have: Budget table in Odoo
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  href="/contact-us"
                  className="uppercase hover:bg-[#6f9a37] rounded-md border border-[#82B440] bg-[#82B440] text-white font-semibold w-full py-3 text-center transition-colors"
                >
                  Buy Now
                </Link>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={LIVE_PREVIEW_URL}
                  className="uppercase rounded-md text-center hover:bg-green-100 text-[#6f9a37] border border-[#6f9a37] bg-white font-semibold w-full py-3 transition-colors"
                >
                  Live Preview
                </a>
              </div>

              <p className="italic text-center text-xs font-semibold py-3 text-gray-500">
                Price is in US dollars and includes all taxes
              </p>

              <Link href="/contact-us" className="flex justify-center gap-2 hover:underline">
                <img className="h-[30px] block w-auto" src="/images/dashboards/chatroom.png" alt="chat with us" />
                <p className="text-md text-center text-blue-800 font-semibold">Chat with our experts</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREREQUISITES ===== */}
      <section className="flex w-full justify-center items-center py-8 px-4">
        <div className="flex flex-col md:flex-row w-full lg:w-4/5 gap-4">
          <h3 className="text-lg text-[#23456e] font-semibold mt-6 mb-4 whitespace-nowrap">
            Pre-requisites —
          </h3>
          <div className="font-bold text-gray-600">
            <ul className="flex gap-2 flex-wrap capitalize list-disc pl-4">
              {prerequisites.map((p) => (
                <li key={p} className="ml-4">{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== LIVE PREVIEW ===== */}
      <section className="space-y-12 mt-10 px-5 py-10">
        <h2 className="text-center font-bold text-3xl uppercase text-[#1a3454]">Live Preview</h2>
        <div className="mx-auto max-w-[850px]">
          <BrowserMockup className="h-[300px] sm:h-[380px] lg:h-[539px]">
            <LazyIframe src={LIVE_PREVIEW_URL} title="Budget Sale Dashboard Live Preview" />
          </BrowserMockup>
        </div>
      </section>

      {/* ===== OVERVIEW ===== */}
      <section className="mt-12 px-5 sm:px-16 lg:px-44">
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mb-8">Overview</h2>

        {/* Mobile dashboard image */}
        <div className="lg:hidden w-full mb-8">
          <h3 className="text-[#1a3454] text-center font-semibold py-2 text-xl">Budget and Sales Dashboard</h3>
          <BrowserMockup>
            <img loading="lazy" src="/images/dashboards/budget-dashboard.png" alt="Budget Sales Dashboard" className="w-full" />
          </BrowserMockup>
        </div>

        <div className="mt-2 space-y-6 text-lg text-justify">
          <p className="text-gray-700">
            This dashboard helps to understand your company&apos;s sales and budget figures on the basis of data available
            on Odoo. It includes various key elements like Net Income, EBITDA, etc. to understand the budgetary status of
            the company. Features related to sales and products play a crucial role in understanding the company&apos;s
            needs and in taking decisions accordingly.
          </p>
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#23456e]">Customized dashboards</h3>
            <p className="text-gray-700 px-1">
              The organization&apos;s design and UI templates are reflected in the way our dashboard is made. This makes sure
              that using and navigating the dashboard is simple. Since we create dashboards from scratch, we can tailor
              them to the specific needs of the organization.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#23456e]">Real-Time Data</h3>
            <p className="text-gray-700 px-1">
              The dashboard can be refreshed in a matter of minutes, ensuring that the data reflected is precise to the
              last detail. This allows organizations to make informed decisions based on real-time data.
            </p>
          </div>
        </div>
      </section>

      {/* ===== DESKTOP OVERVIEW DIAGRAM ===== */}
      <section className="hidden lg:block mt-12 px-8">
        <div className="w-full flex items-center justify-center gap-4">
          {/* Left KPIs */}
          <div className="w-[250px] flex flex-col justify-between gap-16">
            <div className="flex flex-col items-end pr-10">
              <h4 className="py-1 font-semibold text-xl text-gray-800">Net Income</h4>
              <div className="h-[4px] rounded-full w-[100px] bg-[#F5A632]" />
              <p className="text-gray-500 pt-2 text-sm text-right">
                Net income is the amount of accounting profit a company has left over after paying off all its expenses.
              </p>
            </div>
            <div className="flex flex-col items-end pr-10">
              <h4 className="py-1 font-semibold text-xl text-gray-800">COGS</h4>
              <div className="h-[4px] rounded-full w-[100px] bg-[#898789]" />
              <p className="text-gray-500 pt-2 text-sm text-right">
                Cost of goods sold (COGS) is the cost of acquiring or manufacturing the products that a company sells during a period.
              </p>
            </div>
          </div>

          {/* Center Dashboard */}
          <div>
            <h3 className="text-[#1a3454] text-center font-semibold py-2 text-xl">Budget Sales Dashboard</h3>
            <BrowserMockup className="h-[400px] w-[631px]">
              <img loading="lazy" src="/images/dashboards/budget-dashboard.png" alt="Budget Sales Dashboard Features" className="w-full h-full object-cover" />
            </BrowserMockup>
          </div>

          {/* Right KPI */}
          <div className="w-[250px] flex flex-col justify-start">
            <div className="pl-10">
              <h4 className="py-1 text-xl font-semibold text-gray-800">EBITDA</h4>
              <div className="h-[4px] rounded-full w-[100px] bg-[#97C222]" />
              <p className="text-gray-500 pt-2 text-sm">
                An indicator of operating profitability, EBITDA measures earnings before deducting non-operating costs like interest, taxes, depreciation, and amortization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== KEY KPIs ===== */}
      <section className="px-5 sm:px-16 lg:px-44 mt-24">
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mb-8">
          Key KPIs Used in Budget Sales Dashboards
        </h2>

        <div className="w-full lg:w-[80%] mx-auto flex justify-center mb-8">
          <div className="relative">
            <img loading="lazy" src="/images/dashboards/budget-kpi.png" alt="KPIs: Net Income, COGS, EBITDA" className="rounded-md shadow-md" />
            <span className="absolute top-2 left-2 bg-[#1a3454] text-white text-xs px-3 py-1 rounded-full">
              KPI&apos;s
            </span>
          </div>
        </div>

        <ul className="text-lg sm:w-[85%] mx-auto text-justify space-y-6 text-gray-700">
          {kpis.map((kpi) => (
            <li key={kpi.name}>
              <strong className="text-[#23456e]">{kpi.name} —</strong> {kpi.desc}
            </li>
          ))}
        </ul>

        {/* ===== SLICERS ===== */}
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mt-16 mb-8">
          Slicers Used in Budget Sales Dashboards
        </h2>

        <div className="flex flex-col sm:flex-row gap-12 items-center">
          <div className="flex-shrink-0">
            <div className="relative">
              <img loading="lazy" src="/images/dashboards/budget-slicer.png" alt="Slicers: Company, Sales Month, Budget Month, Sales Rep" className="rounded-md shadow-md" />
              <span className="absolute top-2 left-2 bg-[#1a3454] text-white text-xs px-3 py-1 rounded-full">
                Slicers
              </span>
            </div>
          </div>
          <ul className="text-lg text-justify space-y-6 text-gray-700">
            {slicers.map((s) => (
              <li key={s.name}>
                <strong className="text-[#23456e]">{s.name} —</strong> {s.desc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 mt-8 text-center">
        <h2 className="text-2xl font-bold text-[#1a3454] mb-4">Ready to get started?</h2>
        <p className="text-gray-600 mb-6">Get this dashboard for your Odoo data today.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            href="/contact-us"
            className="bg-[#82B440] text-white text-lg px-10 py-3 rounded-md hover:bg-[#6f9a37] transition-colors font-semibold"
          >
            Buy Now
          </Link>
          <a
            href={LIVE_PREVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#1a3454] text-[#1a3454] text-lg px-10 py-3 rounded-md hover:bg-[#1a3454] hover:text-white transition-colors font-semibold"
          >
            Live Preview
          </a>
        </div>
      </section>
    </>
  );
}