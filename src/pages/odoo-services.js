import Link from 'next/link';
import SEO from '@/components/SEO';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import { SERVICES } from '@/data/siteData';

export default function OdooServicesPage() {
  return (
    <>
      <SEO
        title="Odoo Development Services"
        description="Techneith provides comprehensive Odoo development services including implementation, consultancy, integration, customization, migration, and Power BI dashboards."
        canonical="/odoo-services"
      />

      {/* Hero */}
      <section className="bg-gray-100 rounded-b-[20px] min-h-[70vh] flex items-center relative overflow-hidden">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20 w-full">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            {/* Left floating icons */}
            <div className="hidden md:flex flex-col gap-16 items-center w-[20%]">
              <img src="/images/nav/odoo-logo.png" alt="Odoo" className="w-36 animate-float" loading="lazy" />
              <img src="/images/react.png" alt="React" className="w-24 animate-float" style={{ animationDelay: '2s' }} loading="lazy" />
              <img src="/images/nav/powerBiBg.png" alt="Power BI" className="w-36 animate-float" style={{ animationDelay: '4s' }} loading="lazy" />
            </div>

            {/* Center content */}
            <div className="flex flex-col items-center text-center py-16 w-full md:w-[40%]">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-navy font-display">
                Odoo Development Company
              </h1>
              <p className="text-gray-700 pt-6 text-lg md:text-xl">
                Techneith provides all Odoo related cross platform services
              </p>
              <Link href="/contact-us" className="btn-secondary mt-8 text-lg px-8 py-3">
                Contact Us
              </Link>
            </div>

            {/* Right floating icons */}
            <div className="hidden md:flex flex-col gap-16 items-center w-[20%]">
              <img src="/images/nav/powerBiBg.png" alt="Power BI" className="w-40 animate-float" style={{ animationDelay: '1s' }} loading="lazy" />
              <img src="/images/nav/tableauLogo.png" alt="Tableau" className="w-44 animate-float" style={{ animationDelay: '3s' }} loading="lazy" />
              <img src="/images/nav/odoo-logo.png" alt="Odoo" className="w-36 animate-float" style={{ animationDelay: '5s' }} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Best Odoo Services */}
      <section className="py-20 lg:py-28">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <SectionHeading
            title="Best Odoo Services at Techneith"
            subtitle="At Techneith, we assist businesses to run and use Odoo efficiently for their specific needs. Through our high-end Odoo services, you can bring your business to advantage."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.title} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Power BI Dashboards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <SectionHeading title="Power BI Dashboards for Business Strategies" />

          <div className="mt-12 flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-3/5">
              <img
                src="/images/power_bi_connector/top3images2.png"
                alt="Power BI Dashboards"
                className="w-full rounded-xl shadow-lg"
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-2/5 text-center md:text-left">
              <p className="text-gray-700 text-lg">
                Techneith has a specialization in delivering custom dashboards to view{' '}
                <a href="https://www.odoo.com/" className="font-semibold underline text-gray-900" target="_blank" rel="noopener noreferrer">
                  Odoo ERP
                </a>{' '}
                reports precisely. This makes the process of analyzing financial data easier and more efficient.
              </p>
              <ul className="mt-6 space-y-4 text-left">
                <li>
                  <strong className="text-brand-navy uppercase block">Plug n Play</strong>
                  <span className="text-sm text-gray-600">We provide Power BI dashboards with plug-and-play features to integrate Odoo data automatically.</span>
                </li>
                <li>
                  <strong className="text-brand-navy uppercase block">Real time updates!</strong>
                  <span className="text-sm text-gray-600">It comes with real-time updates — one click on &apos;refresh&apos;, and you are done!</span>
                </li>
              </ul>
              <Link href="/contact-us" className="inline-block mt-8 bg-brand-orange text-white px-6 py-2.5 rounded-lg font-medium shadow-lg hover:opacity-90 transition-opacity">
                Get Custom Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <SectionHeading
            title="Why Choose Techneith?"
            subtitle="We bring expertise, reliability, and innovation to every project."
          />
          <div class="w-full px-3 sm:px-10 xl:px-60 ">
       
        <p class="text-sm text-justify lg:text-lg text-gray-700">The three T's—Trust, Transparency, and Total
          Commitment—are core values of Techneith, and they guarantee that our customers can always trust us. We have a
          committed team that makes sure you can utilise any of our products without facing any inconveniences.
          We offer consumers the most affordable solutions that they can rely on indefinitely. As a team, we are
          committed
          to providing you with the best solution possible because we firmly believe in what we do. We at Techneith have
          the most competitive costs with respect to the services provided by us when compared to our other competitors
          and we as a team also ensure that the flexibility of the client and comfort is our top most priority.
        </p>
        <p class="text-sm lg:text-lg mb-10 my-6 text-gray-700">We at Techneith are the upcoming pioneers of the new era
          of
          data driven technology and IT solutions.</p>
        <div class="flex justify-center w-full">
          <a data-aos="fade" href="/blogs" class="shadow-lg bg-[#2582CE] px-6 py-3 text-white font-semibold rounded-md aos-init">Checkout Our Blogs</a>
        </div>
      </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-navy">
        <div className="max-w-inner-content mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white font-display">Ready to get started?</h2>
          <p className="text-white/70 mt-3 text-lg">Let our experts help you build the perfect Odoo solution.</p>
          <Link href="/contact-us" className="inline-block mt-8 bg-white text-brand-navy font-semibold px-10 py-3 rounded-lg hover:bg-gray-100 transition-colors">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
