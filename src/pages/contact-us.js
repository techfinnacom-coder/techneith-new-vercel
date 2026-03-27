import SEO from '@/components/SEO';
import ContactForm from '@/components/ContactForm';
import { SITE_CONFIG } from '@/data/siteData';

export default function ContactUsPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Techneith',
    url: `${SITE_CONFIG.url}/contact-us`,
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Techneith for Odoo development services, Power BI dashboards, and custom ERP solutions. Email: info@techneith.com"
        canonical="/contact-us"
        structuredData={structuredData}
      />

      {/* Hero */}
      <section className="py-16 lg:py-20">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="w-full md:w-1/2 flex justify-center">
              <img src="/images/contact-hero.png" alt="Contact Us" className="max-w-xs w-full" loading="lazy" />
            </div>
            <div className="w-full md:w-3/5">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-navy font-display leading-tight">
                Hello,<br />
                How <span className="text-brand-orange">May</span> I help you?
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                Techneith provides best Odoo ERP solutions online. Connect with our experts
                or check out blogs to find relevant answers.
              </p>
              <a href="/blogs" className="btn-secondary inline-block mt-6">Check Out Blogs</a>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-12">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <div className="flex flex-col md:flex-row gap-8 max-w-4xl mx-auto rounded-xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Sidebar */}
            <div className="w-full md:w-2/5 bg-brand-teal p-8 flex flex-col items-center text-center text-white">
              <h3 className="text-2xl font-bold tracking-wide mb-4">Odoo Development Services</h3>
              <p className="text-white/80 text-sm">5+ years of experience with companies all over the world.</p>
              <a href="/products" className="mt-10 px-5 py-2 bg-sky-400 rounded-lg text-sm font-medium shadow-md hover:bg-sky-300 transition-colors">
                All Products
              </a>
              <p className="mt-4 text-white/70 text-sm">Check out all of our Odoo related products here</p>
            </div>
            {/* Form */}
            <div className="w-full md:w-3/5 p-8">
              <h2 className="text-2xl font-bold text-brand-navy mb-6">Contact Us</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Reach Out */}
      <section className="py-12">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-brand-navy">Reach Out to Us</h2>
          <div className="mt-4">
            <p className="text-lg text-gray-600">Email:</p>
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-lg text-brand-teal hover:underline font-medium">
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </section>

      {/* Info cards */}
      <section className="py-16">
        <div className="max-w-inner-content mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { img: '/images/service/contact3.png', text: 'Got a question on your mind? Reach out to us now' },
              { img: '/images/service/contact2.png', text: 'Get reply within 24 hours' },
              { img: '/images/service/contact1.png', text: 'Book a meeting directly with our executives' },
            ].map((card) => (
              <div key={card.text} className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center text-center card-hover">
                <img src={card.img} alt="" className="w-20 h-20 object-contain mb-4" loading="lazy" />
                <p className="text-sm font-semibold text-gray-700">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
