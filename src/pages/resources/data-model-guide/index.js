import Link from "next/link";
import SEO from "@/components/SEO";

function BrowserMockup({ children, className = "", stepNumber }) {
  return (
    <div className={`relative ${className}`}>
      {stepNumber && (
        <div className="w-[30px] rounded-full shadow-md bg-blue-700 text-white flex items-center justify-center absolute right-[-15px] top-[-15px] h-[30px] z-10">
          <p className="text-sm font-bold">{stepNumber}</p>
        </div>
      )}
      <div className="border rounded-md overflow-hidden">
        <div className="flex items-center rounded-t-md border-b w-full bg-white min-h-[20px] py-1.5 px-3">
          <div className="w-3 mr-2 h-3 rounded-full bg-red-500" />
          <div className="w-3 mr-2 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="relative h-full w-full">
          {children}
        </div>
      </div>
    </div>
  );
}

function Divider() {
  return <div className="w-[80%] mx-auto border border-dashed border-[#FF9900]" />;
}

export default function DataModelGuide() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    name: "Odoo Data Model Installation & User Guide",
    description:
      "Step-by-step guide to install and use the Odoo Data Model module by Techneith. Explore entity-relationship diagrams, model fields, and relations inside your Odoo instance.",
    author: { "@type": "Organization", name: "Techneith" },
    publisher: { "@type": "Organization", name: "Techneith" },
    mainEntityOfPage: "https://techneith.com/resources/data-model-guide",
  };

  const installationSteps = [
    {
      step: "1.1",
      text: "Copy the License Key you received from Techneith on your email",
      image: "/images/resources/data-model/dataModuleVerification.jpg",
    },
    {
      step: "1.2",
      text: "Head to your Odoo and make sure you have installed the Odoo Data Model Module. Once you have installed the module go to the Settings page.",
      image: "/images/resources/data-model/odooDataManual2.png",
    },
    {
      step: "1.3",
      text: "Click Odoo Data Model on the left panel (this will be available only after Odoo Data Model Module is installed on your Odoo)",
      image: "/images/resources/data-model/dataModelManual.jpg",
    },
    {
      step: "1.4",
      text: "Paste your License Key in the License Key field (was copied in Step 1.1). Then click Save and then Generate Token.",
      image: "/images/resources/data-model/dataModelManual2.jpg",
    },
    {
      step: "1.5",
      text: "Head to your Odoo Menu and Click on Odoo Data Model menu entry.",
      image: "/images/resources/data-model/saveDataModel.jpg",
      imageWidth: "200px",
      extra: "You can now use Odoo Data Model ~by Techneith",
    },
  ];

  const usageSteps = [
    {
      number: 1,
      image: "/images/resources/data-model/module.png",
      alt: "Odoo Data Model overview",
      width: "lg:w-[850px]",
      points: [
        "Left side section of the screen shows list of all models with search bar placed on the top.",
        "Right side section shows a chart with relation diagrams, a minimap and a control panel.",
      ],
    },
    {
      number: 2,
      image: "/images/resources/data-model/modellist.png",
      alt: "All models list",
      width: "lg:w-[450px]",
      layout: "side",
      points: [
        "Type a model name on the searchbar on top of model list or scroll down to find a model in the list.",
        "Click on the model name to get its relation with other models in a beautiful entity relation chart.",
        "Click on the arrow next to model name to get list of all fields inside that model.",
      ],
    },
    {
      number: 3,
      image: "/images/resources/data-model/fieldlist.png",
      alt: "Field list view",
      width: "lg:w-[655px]",
      points: [
        "Type a field name in the searchbar on top of list or scroll manually.",
        "Click on the field name to get its detailed information.",
      ],
    },
    {
      number: 4,
      image: "/images/resources/data-model/relations.png",
      alt: "Odoo Data Model relations",
      width: "lg:w-[850px]",
      points: [
        "Use control panel to center, zoom-in, zoom-out or lock controls on the ER diagram chart.",
        "Click on a node to get the nested relations of clicked model with other models.",
      ],
    },
    {
      number: 5,
      image: "/images/resources/data-model/fieldsearch.png",
      alt: "Field search",
      width: "lg:w-[850px]",
      points: [
        "Use the searchbar on top to search a field name and get list of models related to it.",
      ],
    },
    {
      number: 6,
      image: "/images/resources/data-model/modal.png",
      alt: "Model copy modal",
      width: "lg:w-[850px]",
      points: [
        "Click on a model name to copy it so that it's easier to search it to get its relations.",
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Odoo Data Model Guide - Installation & Usage"
        description="Step-by-step guide to install and use the Odoo Data Model module by Techneith. Explore entity-relationship diagrams, model fields, and relations inside your Odoo instance."
        canonical="/resources/data-model-guide"
        structuredData={structuredData}
      />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden">
        <div className="w-full h-[800px] md:h-[600px] xl:h-[650px] lg:h-[750px] -z-10 absolute top-0 bg-gradient-to-br from-[#160649] via-[#1a0a5c] to-[#2d1b69]" />
        <div className="relative pt-24 md:pt-32">
          <div className="flex flex-col justify-center items-center md:flex-row w-full lg:w-4/5 py-4 mx-auto px-4 min-h-[500px]">
            <div className="flex flex-col w-full md:w-2/5 justify-center items-center md:items-start">
              <p className="text-white text-sm md:text-base w-fit tracking-wider py-2 px-4 bg-[#54a1ad] rounded-lg">
                Advanced Odoo UI
              </p>
              <h1 className="text-3xl md:text-5xl font-semibold text-center md:text-left mb-4 py-2 text-white tracking-wide">
                Odoo Data Model Guide
              </h1>
              <p className="w-4/5 text-sm md:text-base md:text-left text-center text-gray-200">
                Techneith offers a comprehensive Odoo Data Model module that lets you
                explore entity-relationship diagrams, model fields, and relations
                directly inside your Odoo instance. This guide walks you through
                installation and usage.
              </p>
              <div className="flex flex-col md:flex-row text-center gap-4 my-4 mt-10">
                <Link
                  href="/contact-us"
                  className="py-3 px-5 bg-white text-[#160649] font-semibold rounded-3xl hover:bg-gray-100 transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </div>
            <div className="w-4/5 md:w-3/5 flex justify-evenly items-center mt-12 md:mt-0">
              <div className="flex flex-col justify-center items-center">
                <img
                  src="/images/home/reactApplication.png"
                  alt="Odoo Data Model"
                  width="350"
                  height="auto"
                />
              </div>
              <p className="text-5xl font-bold px-5 text-white">+</p>
              <div className="flex justify-center items-center">
                <img
                  src="/images/nav/odoo-logo.png"
                  alt="Odoo Logo"
                  width="200"
                  height="auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INSTALLATION GUIDE ===== */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl text-[#1A3454] font-bold text-center mb-12">
            Odoo Data Model Installation
          </h2>

          <div id="moduleVerification" className="mt-8">
            <h3 className="text-3xl font-bold text-center mb-4">
              Step 1: Module Verification
            </h3>
            <p className="italic text-gray-800 text-center text-lg mb-8">
              Install the module on your Odoo and follow the steps given below to verify your module
            </p>

            <div className="flex flex-col gap-12">
              {installationSteps.map((step) => (
                <div key={step.step} className="flex flex-col items-center text-center">
                  <p className="text-lg mb-4">
                    <span className="font-semibold">{step.step}</span> {step.text}
                  </p>
                  {step.extra && (
                    <p className="text-lg font-semibold mb-2">
                      {step.extra}
                    </p>
                  )}
                  <img
                    className="my-4 rounded-md shadow-md"
                    src={step.image}
                    alt={`Step ${step.step}`}
                    style={{ maxWidth: step.imageWidth || "800px", width: "100%" }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== USAGE GUIDE ===== */}
      <section className="py-16 px-4 space-y-10">
        <h2 className="text-4xl text-[#1A3454] font-bold text-center mb-12">
          How to Use Odoo Data Model
        </h2>

        {usageSteps.map((step, idx) => (
          <div key={step.number}>
            {step.layout === "side" ? (
              /* Side-by-side layout for step 2 */
              <div className="flex flex-col items-center py-5 justify-center">
                <div className="flex md:flex-row flex-col gap-10">
                  <BrowserMockup
                    stepNumber={step.number}
                    className={`w-full sm:w-[600px] ${step.width}`}
                  >
                    <img
                      className="w-full block h-auto"
                      src={step.image}
                      alt={step.alt}
                      loading="lazy"
                    />
                  </BrowserMockup>
                  <div className="w-full md:w-[350px]">
                    <ul className="flex flex-col text-justify gap-8 text-lg text-[#160649] font-semibold list-disc h-full justify-center pl-5">
                      {step.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              /* Stacked layout */
              <div className="flex items-center py-5 justify-center">
                <div className={`flex items-center gap-4 flex-col w-full sm:w-[600px] h-auto ${step.width}`}>
                  <BrowserMockup stepNumber={step.number} className="w-full">
                    <img
                      className="w-full block h-auto"
                      src={step.image}
                      alt={step.alt}
                      loading="lazy"
                    />
                  </BrowserMockup>
                  <div className="w-full px-5">
                    <ul className="text-justify text-lg text-[#160649] font-semibold list-disc pl-5">
                      {step.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
            {idx < usageSteps.length - 1 && <Divider />}
          </div>
        ))}
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 bg-[#F8F8F8]">
        <div className="bg-white p-5 max-w-4xl mx-auto rounded-lg shadow-sm">
          <div className="flex flex-col md:flex-row md:justify-around items-center gap-6">
            <div className="flex flex-col items-center md:items-start">
              <h3 className="text-center md:text-left text-xl sm:text-2xl md:text-3xl font-bold">
                Need Help with Odoo Data Model?
              </h3>
              <p className="text-center md:text-left text-sm sm:text-base md:text-lg py-3 text-gray-600">
                Our team is ready to assist you with installation, customization, or any questions.
              </p>
            </div>
            <Link
              href="/contact-us"
              className="p-2 px-5 border border-[#3182CE] rounded-md bg-white text-[#3182CE] hover:bg-[#3182CE] hover:text-white transition-colors whitespace-nowrap"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}