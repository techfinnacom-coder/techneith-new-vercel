import { useState, useEffect } from "react";
import Link from "next/link";
import SEO from "@/components/SEO";

const sidebarLinks = [
  { id: "requestKey", label: "Request License Key" },
  { id: "moduleVerification", label: "Module Verification" },
  { id: "desktopConfig", label: "Desktop Configuration" },
  { id: "connectingOdoo", label: "Connecting with Odoo" },
  { id: "linkingFetching", label: "Linking and Data Fetching" },
  { id: "reflectData", label: "Reflect Data Change" },
  { id: "dashboards", label: "What Next?" },
];

function StepImage({ src, alt, width = "700px" }) {
  return (
    <img
      className="my-4 rounded-md shadow-md w-full"
      style={{ maxWidth: width }}
      src={src}
      alt={alt}
      loading="lazy"
    />
  );
}

function DashboardCard({ title, videoSrc, features, link, label }) {
  return (
    <div className="w-full mt-5 gap-10 flex flex-col lg:flex-row">
      <div className="flex-shrink-0">
        <div className="relative rounded-md overflow-hidden shadow-md">
          <video
            className="h-[300px] w-auto"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
          <span className="absolute top-2 left-2 bg-[#1a3454] text-white text-xs px-3 py-1 rounded-full">
            {label}
          </span>
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="text-3xl text-[#1a3454] font-bold">{title}</h3>
        <ul className="space-y-1">
          {features.map((f, i) => (
            <li key={i}>
              <span className="text-[#0b5cab]">➤</span> {f}
            </li>
          ))}
        </ul>
        <div className="bg-[#F3F3F3] px-6 py-2 rounded">
          <div className="flex flex-col sm:flex-row text-sm">
            <span><strong>Free —</strong> Installation •&nbsp;</span>
            <span><strong>Free —</strong> 6 Months Support •&nbsp;</span>
            <span className="font-semibold">Lifetime Access</span>
          </div>
        </div>
        <div className="pt-3">
          <Link
            href={link}
            className="py-3 px-5 uppercase rounded-sm text-center hover:bg-blue-100 text-[#0b5cab] border border-[#0b5cab] bg-white font-semibold inline-block"
          >
            View Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OdooPowerBIInstallationGuide() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -60% 0px" }
    );

    sidebarLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Odoo Power BI Connector Installation Guide",
    description:
      "Step-by-step guide to install and configure the Techneith Odoo Power BI Direct Connector. Connect your Odoo ERP data to Microsoft Power BI.",
    step: [
      {
        "@type": "HowToStep",
        name: "Request License Key",
        text: "Request your license key by emailing info@techneith.com with your details.",
      },
      {
        "@type": "HowToStep",
        name: "Module Verification",
        text: "Install the module on Odoo, paste the license key, and generate a token.",
      },
      {
        "@type": "HowToStep",
        name: "Desktop Configuration",
        text: "Download and run the connector EXE on your Windows machine with Power BI Desktop.",
      },
      {
        "@type": "HowToStep",
        name: "Connecting with Odoo",
        text: "Open Power BI Desktop, click Get Data, and search for TechneithConnector.",
      },
      {
        "@type": "HowToStep",
        name: "Linking and Data Fetching",
        text: "Paste the Connector URL and Access Token, select tables, and load data.",
      },
      {
        "@type": "HowToStep",
        name: "Reflect Data Changes",
        text: "Click Refresh in Power BI Desktop to reflect any data changes from Odoo.",
      },
    ],
  };

  return (
    <>
      <SEO
        title="Odoo Power BI Connector Installation Guide"
        description="Step-by-step installation manual for the Techneith Odoo Power BI Direct Connector. Connect Odoo ERP to Microsoft Power BI in minutes."
        canonical="/resources/odoo-power-bi-connector-installation-guide"
        structuredData={structuredData}
      />

      {/* ===== HERO ===== */}
      <section className="bg-gradient-to-r from-[#1a3454] to-[#2d5a8a] pt-28 pb-12">
        <div className="flex w-full px-4 items-end justify-center">
          <div className="flex w-4/5 md:px-8 py-6">
            <div className="flex flex-col z-30">
              <h1 className="text-3xl md:text-4xl text-white font-medium mb-2">
                Odoo to PowerBI Installation Manual
              </h1>
              <div className="text-white tracking-wide flex gap-2 text-sm">
                <Link href="/" className="hover:underline">Home</Link>
                <span>&gt;</span>
                <span>Get Started</span>
                <span>&gt;</span>
                <span>PowerBI Installation Manual</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BUY CTA ===== */}
      <div className="flex flex-col w-full justify-center items-center">
        <div className="flex flex-col md:flex-row justify-evenly w-4/5 mt-10 py-4 border-t-2 border-b-2 gap-6">
          <div className="flex flex-col justify-center gap-4 items-start">
            <h2 className="text-gray-800 text-2xl md:text-3xl font-semibold">
              Haven&apos;t bought Odoo Power BI Connector yet?
            </h2>
            <Link
              href="/products/odoo-power-bi-direct-connector/"
              className="bg-teal-400 px-6 py-2 rounded-lg shadow-2xl text-white hover:bg-teal-500 transition-colors"
            >
              Buy Odoo Power BI Connector
            </Link>
          </div>
          <div className="flex-shrink-0">
            <img
              src="/images/manual/prod.jpg"
              width="300"
              alt="PowerBI Connector Product"
              className="rounded-md"
            />
          </div>
        </div>

        <div className="py-8">
          <div className="flex flex-wrap mt-8 text-xl gap-1 justify-center">
            <p>
              Want expert help for installation support only for{" "}
              <span className="font-semibold">USD 100?</span>
            </p>
            <Link href="/contact-us" className="text-gray-800 underline pl-2">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT WITH SIDEBAR ===== */}
      <div className="flex w-10/12 mx-auto gap-8">
        {/* Left — Steps */}
        <div className="flex flex-col w-full md:w-3/4 justify-center items-center">
          <p className="text-gray-600 text-lg italic pt-6 self-start">
            Please ensure that you have PowerBI Desktop installed in your Windows machine.
          </p>

          {/* Video */}
          <div className="flex flex-col justify-center items-center w-full mt-8">
            <h2 className="text-black text-3xl md:text-4xl font-bold py-4 text-center">
              Watch all steps in this video
            </h2>
            <div className="w-full aspect-video max-w-[700px]">
              <iframe
                className="w-full h-full rounded-md"
                src="https://www.youtube.com/embed/35UrcrHPunY"
                title="Odoo Power BI Installation Guide"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          {/* Step 1 */}
          <div id="requestKey" className="flex flex-col my-8 items-center w-full scroll-mt-28">
            <div className="text-lg px-4 py-2 rounded-lg text-center bg-[#1f97c7] my-4 text-white w-full">
              <span className="font-semibold">Note:</span> Proceed with Step 1 only if you haven&apos;t received your license key. Otherwise, go to Step 2.
            </div>
            <h2 className="text-black text-3xl md:text-4xl font-bold pb-4 text-center">
              Step 1: Request your license key
            </h2>
            <div className="flex flex-col text-lg">
              <div className="flex flex-col md:flex-row gap-2">
                <p className="italic text-gray-800">Click here to request your license key:</p>
                <a href="mailto:info@techneith.com" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
                  info@techneith.com
                </a>
              </div>
              <p className="text-gray-800 italic mt-2">Fill out the following details:</p>
              <ol className="list-decimal text-gray-800 italic pl-8 mt-1 space-y-1">
                <li>Name</li>
                <li>Name of Organization</li>
                <li>Odoo Production and Staging URL</li>
                <li>Purchase/Invoice number (If you are on trial put &quot;Trial&quot; in this field)</li>
              </ol>
            </div>
            <StepImage src="/images/manual/requestLicense.jpeg" alt="Step 1: Requesting your license key" />
            <p className="text-gray-800 italic text-lg mt-2">
              On submitting the form successfully you will receive your license key on the email you mentioned within 48 hours.
            </p>
          </div>

          {/* Step 2 */}
          <div id="moduleVerification" className="flex flex-col mt-16 border-t-2 pt-8 w-full scroll-mt-28">
            <h2 className="text-black text-3xl md:text-4xl font-bold pb-4 text-center">
              Step 2: Module Verification
            </h2>
            <p className="italic text-gray-800 text-center text-lg mb-6">
              Install the module on your Odoo and follow the steps given below to verify your module
            </p>
            <div className="flex flex-col gap-8 items-center text-center">
              <div className="flex flex-col items-center">
                <p className="text-lg"><span className="font-semibold">2.1</span> Copy the License Key you received from Techneith on your email</p>
                <StepImage src="/images/manual/moduleVerification.jpeg" alt="Step 2.1" />
              </div>
              <div className="flex flex-col items-center">
                <p className="text-lg"><span className="font-semibold">2.2</span> Head to your Odoo and make sure you have installed the Odoo PowerBI Direct Connector Module. Once you have installed the module go to the Settings page.</p>
                <StepImage src="/images/manual/moduleVerification2.jpeg" alt="Step 2.2" />
              </div>
              <div className="flex flex-col items-center">
                <p className="text-lg"><span className="font-semibold">2.3</span> Click Bi Connector on left panel (this will be available only after Odoo Power BI Direct Connector Module is installed on your Odoo)</p>
                <StepImage src="/images/manual/moduleVerification3.jpeg" alt="Step 2.3" />
              </div>
              <div className="flex flex-col items-center">
                <p className="text-lg"><span className="font-semibold">2.4</span> Paste your License Key in the License Key field (was copied in Step 2.1). Then click Save and then Generate Token.</p>
                <StepImage src="/images/manual/moduleVerification4.jpeg" alt="Step 2.4" />
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div id="desktopConfig" className="flex flex-col mt-16 border-t-2 pt-8 w-full scroll-mt-28">
            <h2 className="text-black text-3xl md:text-4xl font-bold pb-4 text-center">
              Step 3: Desktop Configuration
            </h2>
            <div className="flex flex-col gap-8 items-center text-center text-lg">
              <div className="flex flex-col items-center">
                <p>Use the below link to download the EXE file and run it on the Windows machine on which Power BI Desktop is installed.</p>
                <a
                  className="underline text-blue-600 mt-2"
                  href="https://www.dropbox.com/s/y7xmd9xa252ovbg/powerbiconnector-3.exe"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Click Here to Download
                </a>
              </div>
              <div className="flex flex-col items-center">
                <p><span className="font-semibold">3.1</span> Run powerbiconnector.exe on your Windows machine. (Right click on powerbiconnector.exe and click Run as Administrator). This configures your PowerBI Desktop with Odoo Connector.</p>
                <StepImage src="/images/manual/desktopConfig.jpeg" alt="Step 3.1" />
              </div>
              <div className="flex flex-col items-center">
                <p><span className="font-semibold">3.2</span> After running powerbiconnector.exe you can see feedback message and notification (as shown in below images). This confirms our configuration is done successfully.</p>
                <StepImage src="/images/manual/desktopConfig2.jpeg" alt="Step 3.2" />
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div id="connectingOdoo" className="flex flex-col mt-16 border-t-2 pt-8 w-full scroll-mt-28">
            <h2 className="text-black text-3xl md:text-4xl font-bold pb-4 text-center">
              Step 4: Connecting with Odoo
            </h2>
            <p className="text-lg text-center mb-4">Follow below steps to connect PowerBI with Odoo</p>
            <div className="flex flex-col gap-8 items-center text-center text-lg">
              <div className="flex flex-col items-center">
                <p><span className="font-semibold">4.1</span> Click Get Data on Home Tab in PowerBI Desktop</p>
                <StepImage src="/images/manual/connectingOdoo.jpeg" alt="Step 4.1" />
              </div>
              <div className="flex flex-col items-center">
                <p><span className="font-semibold">4.2</span> Search for TechneithConnector in the Get Data window. Then click Connect.</p>
                <StepImage src="/images/manual/connectingOdoo2.jpeg" alt="Step 4.2" />
              </div>
              <div className="flex flex-col items-center">
                <p>After this you will see the following screen. We will fill this content in Step 5.</p>
                <StepImage src="/images/manual/connectingOdoo3.jpeg" alt="Step 4 - Connector window" />
              </div>
            </div>
          </div>

          {/* Step 5 */}
          <div id="linkingFetching" className="flex flex-col mt-16 border-t-2 pt-8 w-full scroll-mt-28">
            <h2 className="text-black text-3xl md:text-4xl font-bold pb-4 text-center">
              Step 5: Linking and Data Fetching
            </h2>
            <p className="text-lg text-center mb-4">Follow below steps to link connector and fetch data</p>
            <div className="flex flex-col gap-8 items-center text-center text-lg">
              <div className="flex flex-col items-center">
                <p><span className="font-semibold">5.1</span> Copy and Paste Connector URL and Access Token from Odoo (generated in Step 2.4) to Odoo Power BI Direct Connector window (left in Step 4.2). After this click OK.</p>
                <StepImage src="/images/manual/linking.jpeg" alt="Step 5.1" />
              </div>
              <div className="flex flex-col items-center">
                <p><span className="font-semibold">5.2</span> You can see tables from your Odoo database. Select tables you want to continue with in PowerBI and click Load.</p>
                <StepImage src="/images/manual/linking2.jpeg" alt="Step 5.2" />
              </div>
              <div className="flex flex-col items-center">
                <p><span className="font-semibold">5.3</span> Tables are being fetched and you can see loading as shown in the below image.</p>
                <p className="text-sm text-gray-600">Note: Time to load data depends on the size of data to be fetched</p>
                <StepImage src="/images/manual/linking3.jpeg" alt="Step 5.3" />
              </div>
              <div className="flex flex-col items-center">
                <p><span className="font-semibold">5.4</span> Odoo Database is now connected successfully with PowerBI Desktop and you can see content of your tables.</p>
                <StepImage src="/images/manual/linking4.jpeg" alt="Step 5.4" />
              </div>
            </div>
          </div>

          {/* Step 6 */}
          <div id="reflectData" className="flex flex-col mt-16 border-t-2 pt-8 w-full scroll-mt-28">
            <h2 className="text-black text-3xl md:text-4xl font-bold pb-4 text-center">
              Step 6: How to Reflect Data Change in PowerBI Desktop if there is change in data in Odoo
            </h2>
            <div className="flex flex-col gap-8 items-center text-center text-lg">
              <div className="flex flex-col items-center">
                <p>Click on the Refresh button in Home tab. (This loads and reflects the changes happened to data in Odoo)</p>
                <StepImage src="/images/manual/reflect.jpeg" alt="Step 6 - Refresh" />
              </div>
            </div>
          </div>
        </div>

        {/* Right — Sticky Sidebar */}
        <div className="w-1/4 hidden md:flex flex-col rounded-lg bg-[#385a64] text-white self-start py-4 px-4 mt-4 sticky top-[100px]">
          <h3 className="font-semibold text-lg">Quick Overview:</h3>
          <ul className="text-center mt-2">
            {sidebarLinks.map(({ id, label }) => (
              <li key={id} className="my-2">
                <a
                  href={`#${id}`}
                  className={`block transition rounded-lg py-3 px-4 hover:bg-[#e4e4e4] hover:text-black ${
                    activeSection === id ? "bg-[#e4e4e4] text-black" : ""
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ===== DASHBOARDS SECTION ===== */}
      <section id="dashboards" className="py-16 px-5 lg:px-10 md:px-20 scroll-mt-28">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1a3454] font-bold">
            What Next? Try readymade dashboards handcrafted for Odoo
          </h2>
          <p className="text-gray-700 mt-3">
            Checkout these <strong>plug and play dashboards</strong> specially made for your Odoo. Get a free trial for these popular dashboards on your Odoo dataset.
          </p>

          <DashboardCard
            title="Profit and Loss Dashboard"
            videoSrc="/images/dashboards/p-l-dashboard.mp4"
            label="Profit & Loss"
            features={[
              "Growing & Declining Products",
              "Customized dashboards",
              "Real-Time Data",
            ]}
            link="/dashboards/odoo-profit-loss-dashboard-power-bi"
          />

          <DashboardCard
            title="Budget Dashboard"
            videoSrc="/images/dashboards/budget-sale.mp4"
            label="Budget"
            features={[
              "Sorted Datasets",
              "Reliable Data",
              "Combination of Budget & Sales",
            ]}
            link="/dashboards/budget-dashboard"
          />
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <div className="flex flex-col items-center bg-[#385a64] rounded-lg my-8 py-8 mx-4 md:mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row justify-evenly w-4/5 py-4 gap-6">
          <div className="flex-shrink-0">
            <img
              src="/images/manual/dash.jpg"
              width="300"
              alt="Custom Dashboards"
              className="rounded-md"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 items-center px-6">
            <h2 className="text-white text-center text-2xl md:text-3xl">
              Discuss your dashboard requirements with us
            </h2>
            <Link
              href="/contact-us"
              className="bg-teal-400 px-6 py-2 mt-4 rounded-lg shadow-2xl text-white hover:bg-teal-500 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}