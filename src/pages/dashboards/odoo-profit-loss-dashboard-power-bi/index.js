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
        <iframe className="w-full h-full" src={src} title={title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; gyroscope; web-share" allowFullScreen loading="lazy" />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-500">Loading preview...</div>
      )}
    </div>
  );
}

const features = [
  "Growing & Declining Products",
  "Customized dashboards",
  "Real-Time Data",
];

const prerequisites = [
  "Account Account", "Account account type", "Account move", "Account move line",
];

const comparisonRows = [
  { item: "Data Source", odoo: "Odoo reports are built based on multiple data tables connected in one or more ways.", powerbi: "Power BI dashboards are built on Odoo tables and transformed data as needed.", bg: "" },
  { item: "Number of Pages", odoo: "Odoo reports are generally single page consolidated reports showing important but limited information.", powerbi: "Power BI dashboards show important data in multiple interactive KPIs across multiple pages for detailed intuitive understanding.", bg: "bg-[#E9E9E9]" },
  { item: "Visualizations", odoo: "Odoo reports show text summary of data. This way of reporting is least intuitive.", powerbi: "Power BI Dashboards concentrate on building insights into the data by using attractive visuals, graphs, charts, etc.", bg: "" },
  { item: "Template", odoo: "Odoo Reports generally have a set template that is hard to alter and shows few to none visual KPIs.", powerbi: "Dashboards can have multiple templates. Power BI dashboards are flexible to develop and easy to alter to fit the needs of the business.", bg: "bg-[#E9E9E9]" },
];

const kpis = [
  { name: "Income", desc: "Income a company makes from selling products or services throughout a given time frame." },
  { name: "OPEX (Operating Expenses)", desc: "Routine costs associated with operating a firm, including rent, employee wages, and utility costs." },
  { name: "EBITDA", desc: "An indicator of a company's operating profitability, EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortization) measures earnings before deducting non-operating costs." },
  { name: "Gross Profit", desc: "A company's profit earned before deducting operational expenditures is known as gross profit, which is the difference between revenue and cost of products sold." },
  { name: "NET Profit", desc: "The profit earned by a company after subtracting all expenses, including taxes and interest." },
];

const LIVE_PREVIEW_URL = "https://app.powerbi.com/view?r=eyJrIjoiN2QyMTUwZDQtOTQ0OC00ZGEyLTlkYzItMWE1NTg0NTA4YjVlIiwidCI6ImI2NzFmYmQxLWUyOTItNDVlZS05MGM2LTgzNjg3MzFlOTFiOCJ9";

export default function ProfitLossDashboard() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Profit & Loss Dashboard for Odoo - Power BI",
    description: "Plug and Play Power BI Profit and Loss Dashboard for Odoo. Analyze Income, OPEX, EBITDA, Gross Profit and Net Profit with real-time data.",
    image: "/images/dashboards/image3.png",
    brand: { "@type": "Brand", name: "Techneith" },
    offers: { "@type": "Offer", price: 1100, priceCurrency: "USD", availability: "https://schema.org/InStock" },
  };

  return (
    <>
      <SEO
        title="Profit & Loss Dashboard - Odoo Power BI"
        description="Plug and Play Power BI Profit & Loss Dashboard for Odoo. Analyze Income, OPEX, EBITDA, Gross Profit and Net Profit with customizable slicers and real-time data."
        canonical="/dashboards/odoo-profit-loss-dashboard-power-bi"
        ogType="product"
        structuredData={structuredData}
      />

      {/* ===== HERO ===== */}
      <section className="mt-[65px] relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
        <div className="w-full justify-center items-center grid grid-cols-1 lg:grid-cols-7 xl:grid-cols-3 py-6 gap-6 xl:px-10">
          <div className="lg:col-span-4 xl:col-span-2 space-y-8">
            <div className="space-y-3 px-5">
              <h1 className="text-center text-3xl lg:text-5xl text-[#1a3454] font-bold">Profit &amp; Loss Dashboard</h1>
              <p className="text-md lg:text-lg tracking-wider text-center text-gray-600">
                Plug &apos;n&apos; Play — Profit and Loss Power BI dashboard for your Odoo
              </p>
            </div>
            <div className="px-3 xl:px-20">
              <BrowserMockup>
                <video autoPlay muted loop playsInline preload="none">
                  <source src="/images/dashboards/p-l-dashboard.mp4" type="video/mp4" />
                </video>
              </BrowserMockup>
            </div>
          </div>

          {/* Right — Features + Pricing */}
          <div className="w-full lg:col-span-3 xl:col-span-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 px-5 xl:pr-24 gap-4">
            <div className="flex flex-col justify-center">
              <h2 className="text-center text-[#1a3454] text-2xl lg:text-3xl font-semibold">Features</h2>
              <div className="pt-1 py-2 flex flex-col gap-2">
                {features.map((f) => (
                  <div key={f} className="border bg-white flex items-center shadow-md rounded-md w-full py-2 px-5">
                    <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 96 960 960" width="20" className="flex-shrink-0">
                      <path d="M120 216h330v330H120V216Zm60 59v188Zm330-59h330v330H510V216Zm83 59v188ZM120 606h330v330H120V606Zm60 81v189Zm465-81h60v135h135v60H705v135h-60V801H510v-60h135V606Zm-75-330v210h210V276H570Zm-390 0v210h210V276H180Zm0 390v210h210V666H180Z" />
                    </svg>
                    <span className="ml-3">{f}</span>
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
              </div>
              <div className="flex flex-col gap-3">
                <Link href="/contact-us" className="uppercase hover:bg-[#6f9a37] rounded-md border border-[#82B440] bg-[#82B440] text-white font-semibold w-full py-3 text-center transition-colors">Buy Now</Link>
                <a target="_blank" rel="noopener noreferrer" href={LIVE_PREVIEW_URL} className="uppercase rounded-md text-center hover:bg-green-100 text-[#6f9a37] border border-[#6f9a37] bg-white font-semibold w-full py-3 transition-colors">Live Preview</a>
              </div>
              <p className="italic text-center text-xs font-semibold py-3 text-gray-500">Price is in US dollars and includes all taxes</p>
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
          <h3 className="text-lg text-[#23456e] font-semibold mt-6 mb-4 whitespace-nowrap">Pre-requisites —</h3>
          <div className="font-bold text-gray-600 flex items-center">
            <ul className="flex gap-2 flex-wrap capitalize list-disc pl-4">
              {prerequisites.map((p) => (<li key={p} className="ml-4">{p}</li>))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== COMPARISON ===== */}
      <section className="mt-14 px-3 lg:px-8">
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mb-8">Comparison</h2>
        <div className="grid grid-cols-1 lg:grid-cols-7 mt-12 gap-6">
          {/* Left — Odoo Report */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end lg:px-10 gap-6">
            <div className="w-full">
              <h3 className="text-[#1a3454] text-center lg:text-left font-semibold py-1 px-2 text-xl">Odoo Profit and Loss Report</h3>
              <img loading="lazy" src="/images/dashboards/plreport.png" alt="Odoo Profit Loss Report" className="rounded-md shadow-md w-full" />
            </div>
            <div className="py-5">
              <img loading="lazy" src="/images/dashboards/com-arrow.png" alt="comparison arrow" />
            </div>
            {/* Mobile dashboard image */}
            <div className="lg:hidden w-full">
              <h3 className="text-[#1a3454] text-center font-semibold py-2 text-xl">Profit and Loss Dashboard</h3>
              <BrowserMockup>
                <img loading="lazy" src="/images/dashboards/image3.png" alt="Profit and Loss Dashboard" className="w-full" />
              </BrowserMockup>
            </div>
          </div>

          {/* Right — Comparison Table */}
          <div className="lg:col-span-4 lg:px-10 overflow-x-auto">
            <div className="min-w-[500px]">
              <div className="bg-[#1a3454] text-white px-5 rounded-t-md">
                <div className="grid grid-cols-5 font-bold">
                  <div className="col-span-1 py-2 pr-5">Items</div>
                  <div className="col-span-2 px-5 py-2">Odoo Report</div>
                  <div className="col-span-2 py-2">Power BI Dashboard</div>
                </div>
              </div>
              <div className="border-2 shadow-md border-t-0">
                {comparisonRows.map((row) => (
                  <div key={row.item} className={`grid grid-cols-5 px-5 border-b-2 ${row.bg}`}>
                    <div className="col-span-1 py-2 font-bold pr-5">{row.item}</div>
                    <div className="col-span-2 py-2 px-5 text-gray-700">{row.odoo}</div>
                    <div className="col-span-2 py-2 text-gray-700">{row.powerbi}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DESKTOP KPI DIAGRAM ===== */}
      <section className="hidden lg:block mt-12 px-8">
        <div className="w-full flex items-center justify-center gap-4">
          {/* Left KPIs */}
          <div className="w-[250px] flex flex-col justify-between gap-16">
            <div className="flex flex-col items-end pr-10">
              <h4 className="py-1 font-semibold text-xl text-gray-800">Income</h4>
              <div className="h-[4px] rounded-full w-[100px] bg-[#F5A632]" />
              <p className="text-gray-500 pt-2 text-sm text-right">Income a company makes from selling products or services throughout a given time frame.</p>
            </div>
            <div className="flex flex-col items-end pr-10">
              <h4 className="py-1 font-semibold text-xl text-gray-800">OPEX (Operating Expenses)</h4>
              <div className="h-[4px] rounded-full w-[100px] bg-[#898789]" />
              <p className="text-gray-500 pt-2 text-sm text-right">Routine costs associated with operating a firm, including rent, employee wages, and utility costs.</p>
            </div>
          </div>

          {/* Center Dashboard */}
          <div>
            <h3 className="text-[#1a3454] text-center font-semibold py-2 text-xl">Profit and Loss Dashboard</h3>
            <BrowserMockup className="h-[400px] w-[631px]">
              <img loading="lazy" src="/images/dashboards/image2.png" alt="Profit and Loss Dashboard Features" className="w-full h-full object-cover" />
            </BrowserMockup>
          </div>

          {/* Right KPIs */}
          <div className="w-[250px] flex flex-col justify-between gap-16">
            <div className="pl-10">
              <h4 className="py-1 text-xl font-semibold text-gray-800">EBITDA</h4>
              <div className="h-[4px] rounded-full w-[100px] bg-[#373736]" />
              <p className="text-gray-500 pt-2 text-sm">An indicator of operating profitability, EBITDA measures earnings before deducting non-operating costs.</p>
            </div>
            <div className="pl-10">
              <h4 className="py-1 text-xl text-gray-800 font-semibold">Gross Profit</h4>
              <div className="h-[4px] rounded-full w-[100px] bg-[#97C222]" />
              <p className="text-gray-500 pt-2 text-sm">A company&apos;s profit earned before deducting operational expenditures, the difference between revenue and cost of products sold.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== LIVE PREVIEW ===== */}
      <section className="space-y-12 mt-10 px-5 py-10">
        <h2 className="text-center font-bold text-3xl uppercase text-[#1a3454]">Live Preview</h2>
        <div className="mx-auto max-w-[850px]">
          <BrowserMockup className="h-[300px] sm:h-[380px] lg:h-[539px]">
            <LazyIframe src={LIVE_PREVIEW_URL} title="Profit and Loss Dashboard Live Preview" />
          </BrowserMockup>
        </div>
      </section>

      {/* ===== OVERVIEW ===== */}
      <section className="mt-12 px-5 sm:px-16 lg:px-44">
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mb-8">Overview</h2>

        <div className="lg:w-[60%] mx-auto mb-8">
          <div className="relative">
            <img loading="lazy" src="/images/dashboards/image3.png" alt="P&L Dashboard Overview" className="rounded-md shadow-md w-full" />
            <span className="absolute top-2 left-2 bg-[#1a3454] text-white text-xs px-3 py-1 rounded-full">Dashboard</span>
          </div>
        </div>

        <div className="mt-10 space-y-6 text-lg text-justify">
          <p className="text-gray-700">
            Budgeting, accounting, and revenue forecasting are just a few of the complicated financial data that
            organizations must deal with as they expand. Profit and loss (P&amp;L) is one of these and is a crucial aspect
            of every firm; it is important to analyze the factors that contribute to it. The P&amp;L analysis process is
            made simpler for organizations using Techneith&apos;s Profit and Loss Dashboard for Odoo.
          </p>
          <p className="text-gray-700">
            Our Profit and Loss Dashboard is made to assist companies in evaluating their financial performance and
            discovering areas that need improvement. Insights into the organization&apos;s financial data are provided by the
            dashboard in numerous significant ways.
          </p>
          <div className="space-y-3">
            <h3 className="text-lg text-[#23456e] font-bold">Growing &amp; Declining Products</h3>
            <p className="text-gray-700 px-1">
              The dashboard provides a detailed analysis of the sales performance of each product. This helps
              organizations to identify products that are performing well and those that are not.
            </p>
          </div>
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

      {/* ===== KEY KPIs ===== */}
      <section className="px-5 sm:px-16 lg:px-44 mt-24 pb-16">
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mb-8">
          Key KPIs Used in Profit and Loss Dashboards
        </h2>

        <div className="w-full lg:w-[80%] mx-auto flex justify-center mb-8">
          <div className="relative">
            <img loading="lazy" src="/images/dashboards/image1.png" alt="KPIs: Income, OPEX, EBITDA, Gross Profit, NET Profit" className="rounded-md shadow-md" />
            <span className="absolute top-2 left-2 bg-[#1a3454] text-white text-xs px-3 py-1 rounded-full">KPI&apos;s</span>
          </div>
        </div>

        <ul className="text-lg sm:w-[85%] mx-auto text-justify space-y-6 text-gray-700">
          {kpis.map((kpi) => (
            <li key={kpi.name}>
              <strong className="text-[#23456e]">{kpi.name} —</strong> {kpi.desc}
            </li>
          ))}
        </ul>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 text-center bg-[#F8F8F8]">
        <h2 className="text-2xl font-bold text-[#1a3454] mb-4">Ready to get started?</h2>
        <p className="text-gray-600 mb-6">Get this Profit &amp; Loss dashboard for your Odoo data today.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link href="/contact-us" className="bg-[#82B440] text-white text-lg px-10 py-3 rounded-md hover:bg-[#6f9a37] transition-colors font-semibold">Buy Now</Link>
          <a href={LIVE_PREVIEW_URL} target="_blank" rel="noopener noreferrer" className="border border-[#1a3454] text-[#1a3454] text-lg px-10 py-3 rounded-md hover:bg-[#1a3454] hover:text-white transition-colors font-semibold">Live Preview</a>
        </div>
      </section>
    </>
  );
}