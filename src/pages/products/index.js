import SEO from '@/components/SEO';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS } from '@/data/siteData';

export default function ProductsPage() {
  return (
    <>
      <SEO
        title="Products"
        description="Explore Techneith's Odoo products including Power BI Direct Connector, Tableau Direct Connector, and advanced Odoo integration modules."
        canonical="/products"
      />

      {/* Hero */}
      <section className="bg-brand-navy py-16 lg:py-20">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white font-display">Our Products</h1>
          <p className="mt-4 text-white/70 text-lg max-w-2xl mx-auto">
            Engage with powerful, fast and efficient products based on Odoo. Built with best practices and backed by expert support.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <div className="flex flex-wrap justify-center gap-8">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-inner-content mx-auto px-6 text-center">
          <SectionHeading
            title="Need a Custom Solution?"
            subtitle="Our team can build custom Odoo modules and dashboards tailored to your business needs."
          />
          <a href="/contact-us" className="btn-primary mt-8 inline-block text-lg px-10 py-3">
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
