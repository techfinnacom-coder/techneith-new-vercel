import Link from "next/link";
import SEO from "@/components/SEO";

function CheckIcon() {
  return (
    <svg aria-hidden="true" focusable="false" className="text-green-600 w-4 h-4 mr-2 flex-shrink-0" viewBox="0 0 512 512">
      <path fill="currentColor" d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" />
    </svg>
  );
}

const plans = [
  {
    name: "Life-Time",
    price: "1099$",
    period: "/Pay once",
    highlight: true,
    badge: "/images/buy%20page/best-value.png",
    badgeAlt: "best value",
    buyLink: "https://buy.stripe.com/dR601x9C12hj4hy3cW",
    features: [
      "7 days refund policy",
      "Lifetime Access",
      "Includes all benefits",
      "One time payment",
      "Free Installation and setup support",
    ],
  },
  {
    name: "Yearly",
    price: "$ 499",
    period: "/Yearly",
    highlight: false,
    buyLink: "https://buy.stripe.com/3cs01xaG5g89aFW14P",
    features: [
      "7 days refund policy",
      "Manual Renew after 1 year",
      "Includes all benefits",
      "No subscription, Pay manually each time",
      "Free installation support",
    ],
  },
];

export default function OdooPowerBIPricing() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Odoo Power BI Direct Connector",
    description: "Connect Odoo with Microsoft Power BI directly. Choose from Lifetime or Yearly pricing plans.",
    brand: { "@type": "Brand", name: "Techneith" },
    offers: [
      {
        "@type": "Offer",
        name: "Lifetime",
        price: 1099,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      {
        "@type": "Offer",
        name: "Yearly",
        price: 499,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    ],
  };

  return (
    <>
      <SEO
        title="Pricing - Odoo Power BI Direct Connector"
        description="Choose the best plan for the Odoo Power BI Direct Connector. Lifetime access at $1099 or Yearly at $499 with 7-day refund policy and free installation support."
        canonical="/pricing/odoo-power-bi-direct-connector"
        ogType="product"
        structuredData={structuredData}
      />

      <section className="w-full">
        <div className="container pb-28 pt-6 px-2 sm:px-6 mx-auto max-w-none">
          {/* Hero Banner */}
          <div
            className="w-full rounded-md pt-8 pb-36 text-center text-white"
            style={{
              backgroundColor: "hsl(218, 41%, 15%)",
              backgroundImage: `
                radial-gradient(650px circle at 0% 0%, hsl(218, 41%, 35%) 15%, hsl(218, 41%, 30%) 35%, hsl(218, 41%, 20%) 75%, hsl(218, 41%, 19%) 80%, transparent 100%),
                radial-gradient(1250px circle at 100% 100%, hsl(218, 41%, 45%) 15%, hsl(218, 41%, 30%) 35%, hsl(218, 41%, 20%) 75%, hsl(218, 41%, 19%) 80%, transparent 100%)
              `,
            }}
          >
            <h1 className="text-3xl lg:text-4xl font-bold">Odoo PowerBI Direct Connector</h1>
            <p className="text-white text-center mb-12 pt-2 max-w-2xl mx-auto px-4">
              If you want to try the connector go for the yearly package. You can request a refund within the first 7 days if you are not satisfied.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid lg:grid-cols-2 gap-5 md:px-12 xl:px-32 -mt-[130px]">
            {plans.map((plan) => (
              <div key={plan.name} className="p-0 py-12">
                <div className={`block rounded-lg shadow-lg bg-white relative h-full ${plan.highlight ? "z-10 ring-2 ring-[#0074d4]" : ""}`}>
                  {/* Badge */}
                  {plan.badge && (
                    <div className="absolute w-[28%] -left-[5px] -top-[5px] sm:-top-[10px] sm:-left-[10px] md:-top-[14px] md:-left-[14px] lg:-top-[6px] lg:-left-[6px] xl:-top-[9px] xl:-left-[9px]">
                      <img className="block" src={plan.badge} alt={plan.badgeAlt} />
                    </div>
                  )}

                  {/* Header */}
                  <div className="p-6 border-b border-gray-300 text-center">
                    <p className="uppercase mb-4 text-md">
                      <strong className={plan.highlight ? "text-[#0074D4]" : ""}>{plan.name}</strong>
                    </p>
                    <div className="text-2xl mb-6 flex justify-center items-center">
                      <h2 className="text-2xl font-bold mr-2">{plan.price}</h2>
                      <small className="text-gray-500 text-sm">{plan.period}</small>
                    </div>
                    <div className="w-full flex">
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={plan.buyLink}
                        className="w-full rounded-lg bg-[#0074d4] text-white text-center py-3 hover:bg-[#005fa8] transition-colors font-semibold"
                      >
                        Buy
                      </a>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="p-6">
                    <ol className="list-inside">
                      {plan.features.map((feature) => (
                        <li key={feature} className="mb-4 flex items-center">
                          <CheckIcon />
                          {feature}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 text-center">
        <h2 className="text-2xl font-bold text-[#1a3454] mb-4">Have questions about pricing?</h2>
        <p className="text-gray-600 mb-6">Our team is ready to help you choose the right plan.</p>
        <Link href="/contact-us" className="bg-[#1a3454] text-white text-lg px-10 py-3 rounded-md hover:bg-[#2a4a6a] transition-colors">
          Contact Us
        </Link>
      </section>
    </>
  );
}