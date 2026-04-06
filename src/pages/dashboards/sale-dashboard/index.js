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
  "Performance analysis of sales reps.",
  "Customizable Dashboards",
  "Real-Time functionality",
];

const prerequisites = [
  "Account analytical account", "Account analytical tag sale order line rel",
  "Account analytical tag", "Product category", "Product template",
  "Res partner", "Res partner category", "Res partner res partner category rel",
  "Sale Order", "Sale order line rel", "Stock picking",
];

const comparisonRows = [
  {
    item: "Data Source",
    odoo: "Odoo reports are built based on multiple data tables connected in one or more ways.",
    powerbi: "Power BI dashboards are built on Odoo tables and transformed data as needed.",
    bg: "",
  },
  {
    item: "Number of Pages",
    odoo: "Odoo reports are generally single page consolidated reports. Hence, it shows important but few pieces of information on a single page.",
    powerbi: "Power BI dashboards show important data in multiple interactive KPIs. Dashboards can be of multiple pages, allowing users to get detailed intuitive understanding of the data.",
    bg: "bg-[#E9E9E9]",
  },
  {
    item: "Visualizations",
    odoo: "Odoo reports show text summary of data. This way of reporting is least intuitive.",
    powerbi: "Power BI Dashboards concentrate on building insights into the data by using attractive visuals, graphs, charts, etc.",
    bg: "",
  },
  {
    item: "Template",
    odoo: "Odoo Reports generally have a set template. This pre-defined template is hard to alter and shows few to none visual KPIs.",
    powerbi: "Dashboards can have multiple templates. It is up to the creator to visualize the data to fit the needs of the business. Power BI dashboards are flexible to develop and easy to alter.",
    bg: "bg-[#E9E9E9]",
  },
];

const kpis = [
  { name: "Total Sales $", desc: "Total sales is a key performance indicator used by sales departments to track the total amount of revenue generated from sales over a given period. It's also referred to as total revenue and is a good measure of business health." },
  { name: "Margin $", desc: "Margin is the difference between revenue and the cost of goods sold (COGS). It represents the amount left over after accounting for the direct costs associated with producing or acquiring the products or services being sold." },
  { name: "Margin %", desc: "Margin is a financial ratio measuring the percentage of profit a company earns from its revenue. Expressed as a percentage, it indicates how much profit the company makes for every dollar of income generated." },
  { name: "COGS", desc: "Cost of goods sold (COGS) refers to the direct costs of producing the goods sold by a company. This amount includes the cost of the materials and labor directly used to create the good. It excludes indirect expenses, such as distribution costs and sales force costs." },
];

const slicers = [
  { name: "Sale Representative Slicer", desc: "The sales Representative slicer allows you to track your Sales Representative's individual performance and the number of deals in their pipeline, forecasted revenue, and any other performance indicators your team uses." },
  { name: "Invoice Status", desc: "The Invoice Status field lets you know where your customer is in the invoice approval and payment process. The turnaround time for an invoice to move between statuses depends on your customer's internal processes." },
  { name: "Month and Year Slicer", desc: "This provides an interactive way to narrow down the data displayed in visualizations to a particular timeframe, making it easier to focus on specific periods of interest." },
];

const LIVE_PREVIEW_URL = "https://app.powerbi.com/view?r=eyJrIjoiMDg2MzFhMWQtOTQzZi00OWExLTlkYTItYjY2ZGU0MzViZTY5IiwidCI6ImI2NzFmYmQxLWUyOTItNDVlZS05MGM2LTgzNjg3MzFlOTFiOCJ9";

export default function SaleDashboard() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Sales Dashboard for Odoo - Power BI",
    description: "Plug and Play Power BI Sales Dashboard for Odoo. Track sales rep performance, margins, COGS, and revenue with real-time data from Odoo.",
    image: "https://techneith.com/images/dashboards/salesDashboard2.png",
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
        title="Sales Dashboard - Odoo Power BI"
        description="Plug and Play Power BI Sales Dashboard for Odoo. Track sales rep performance, margins, COGS with customizable slicers and real-time data refresh."
        canonical="/dashboards/sale-dashboard"
        ogType="product"
        structuredData={structuredData}
      />

      {/* ===== HERO ===== */}
      <section className=" relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
        <div className="w-full justify-center items-center grid grid-cols-1 lg:grid-cols-7 xl:grid-cols-3 py-6 gap-6 xl:px-10">
          {/* Left — Video + Title */}
          <div className="lg:col-span-4 xl:col-span-2 space-y-8">
            <div className="space-y-3 px-5">
              <h1 className="text-center text-3xl lg:text-5xl text-[#1a3454] font-bold">Sales Dashboard</h1>
              <p className="text-md lg:text-lg tracking-wider text-center text-gray-600">
                Plug &apos;n&apos; Play Dashboard to track and analyse sales data
              </p>
            </div>
            <div className="px-3 xl:px-20">
              <BrowserMockup>
                <video autoPlay muted loop playsInline preload="none">
                  <source src="/images/dashboards/sales-dashboard-demo.mp4" type="video/mp4" />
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
                <Link href="/contact-us" className="uppercase hover:bg-[#6f9a37] rounded-md border border-[#82B440] bg-[#82B440] text-white font-semibold w-full py-3 text-center transition-colors">
                  Buy Now
                </Link>
                <a target="_blank" rel="noopener noreferrer" href={LIVE_PREVIEW_URL} className="uppercase rounded-md text-center hover:bg-green-100 text-[#6f9a37] border border-[#6f9a37] bg-white font-semibold w-full py-3 transition-colors">
                  Live Preview
                </a>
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
          <div className="font-bold text-gray-600">
            <ul className="flex gap-2 flex-wrap capitalize list-disc pl-4">
              {prerequisites.map((p) => (
                <li key={p} className="ml-4">{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== COMPARISON TABLE ===== */}
      <section className="mt-14 px-3 lg:px-8">
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mb-8">Comparison</h2>

        <div className="flex flex-col m-auto justify-center pb-6 items-center">
          <h3 className="text-lg font-bold text-[#23456e] mt-6 mb-4">Odoo sales sample report —</h3>
          <img src="/images/dashboards/salesDashboard1.png" alt="Odoo sales report vs Power BI" className="max-w-[900px] w-full rounded-md shadow-md" loading="lazy" />
        </div>

        <div className="mt-12 lg:px-10 overflow-x-auto">
          <div className="min-w-[600px]">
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
      </section>

      {/* ===== LIVE PREVIEW ===== */}
      <section className="space-y-12 mt-10 px-5 py-10">
        <h2 className="text-center font-bold text-3xl uppercase text-[#1a3454]">Live Preview</h2>
        <div className="mx-auto max-w-[850px]">
          <BrowserMockup className="h-[300px] sm:h-[380px] lg:h-[539px]">
            <LazyIframe src="https://app.powerbi.com/view?r=eyJrIjoiNjM1YTliMzItZWY4Mi00MWQzLTkxZDYtODQwYzRkZjE1MzIzIiwidCI6ImI2NzFmYmQxLWUyOTItNDVlZS05MGM2LTgzNjg3MzFlOTFiOCJ9" title="Sales Dashboard Live Preview" />
          </BrowserMockup>
        </div>
      </section>

      {/* ===== OVERVIEW ===== */}
      <section className="mt-12 px-5 sm:px-16 lg:px-44">
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mb-8">Overview</h2>

        <div className="lg:w-[60%] mx-auto mb-8">
          <div className="relative">
            <img loading="lazy" src="/images/dashboards/salesDashboard2.png" alt="Sales Dashboard Overview" className="rounded-md shadow-md w-full" />
            <span className="absolute top-2 left-2 bg-[#1a3454] text-white text-xs px-3 py-1 rounded-full">Dashboard</span>
          </div>
        </div>

        <div className="mt-10 space-y-6 text-lg text-justify">
          <p className="text-gray-700">
            Tracking and analysing sales data is critical in today&apos;s highly competitive business world. Sales dashboards
            provide a quick and easy way for businesses to gain a comprehensive view of sales data, allowing them to
            make informed decisions that can drive growth and revenue. Techneith provides a sales dashboard with a variety
            of features designed to help businesses make the most of their sales data.
          </p>
          <p className="text-gray-700">
            One of the most notable features of Techneith&apos;s sales dashboard is its ability to track the performance of
            sales representatives. Businesses can use this feature to track individual sales rep performance, allowing
            them to identify top performers and take steps to improve the performance of underperforming reps.
          </p>
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#23456e]">Sales representative performance analysis</h3>
            <p className="text-gray-700 px-1">
              The slicer available in Power BI helps you to select the sales representative thus helping you analyze the
              profits and sales delivered by the salesperson.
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
              The dashboard can be refreshed in minutes, ensuring that the data displayed is accurate to the last detail.
              This enables businesses to make informed decisions based on real-time data.
            </p>
          </div>
        </div>
      </section>

      {/* ===== KEY KPIs ===== */}
      <section className="px-5 pb-16 sm:px-16 lg:px-44 mt-24">
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mb-8">
          Key KPIs Used in Sales Dashboards
        </h2>

        <div className="flex flex-col items-center sm:flex-row gap-10">
          <div className="flex-shrink-0">
            <div className="relative">
              <img loading="lazy" src="/images/dashboards/salesDashboard4.png" alt="Slicers used in sales dashboard" className="rounded-md shadow-md" />
              <span className="absolute bottom-2 left-2 bg-[#1a3454] text-white text-xs px-3 py-1 rounded-full uppercase font-semibold">Slicers</span>
            </div>
          </div>
          <div className="w-full space-y-5">
            <div className="relative">
              <img loading="lazy" src="/images/dashboards/salesDashboard3.png" alt="KPIs used in sales dashboard" className="rounded-md shadow-md" />
              <span className="absolute bottom-2 left-2 bg-[#1a3454] text-white text-xs px-3 py-1 rounded-full uppercase font-semibold">KPI&apos;s</span>
            </div>
            {kpis.map((kpi) => (
              <div key={kpi.name} className="space-y-2">
                <h3 className="text-lg font-bold text-[#23456e]">{kpi.name}</h3>
                <p className="text-gray-700 px-1">{kpi.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Slicers */}
        <h2 className="text-center font-bold text-2xl lg:text-3xl uppercase text-[#1a3454] mt-16 mb-8">Slicers</h2>
        <div className="w-full space-y-4">
          {slicers.map((s) => (
            <div key={s.name} className="space-y-2">
              <h3 className="text-lg font-bold text-[#23456e]">{s.name}</h3>
              <p className="text-gray-700 px-1">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Top Selling Products */}
        <div className="space-y-8 mt-12">
          <div className="lg:w-[60%] mx-auto">
            <div className="relative">
              <img loading="lazy" src="/images/dashboards/salesDashboard5.png" alt="Top Selling Products" className="rounded-md shadow-md w-full" />
              <span className="absolute bottom-2 left-2 bg-[#1a3454] text-white text-xs px-3 py-1 rounded-full uppercase font-semibold">Top Selling Products</span>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-[#23456e]">Delivered sales by month</h3>
            <p className="text-gray-700 px-1">
              This KPI highlights the number of products sold in a particular month and gives a monthly analysis with
              respect to the growth or decline of the products sold.
            </p>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 text-center bg-[#F8F8F8]">
        <h2 className="text-2xl font-bold text-[#1a3454] mb-4">Ready to get started?</h2>
        <p className="text-gray-600 mb-6">Get this sales dashboard for your Odoo data today.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link href="/contact-us" className="bg-[#82B440] text-white text-lg px-10 py-3 rounded-md hover:bg-[#6f9a37] transition-colors font-semibold">
            Buy Now
          </Link>
          <a href={LIVE_PREVIEW_URL} target="_blank" rel="noopener noreferrer" className="border border-[#1a3454] text-[#1a3454] text-lg px-10 py-3 rounded-md hover:bg-[#1a3454] hover:text-white transition-colors font-semibold">
            Live Preview
          </a>
        </div>
      </section>
    </>
  );
}