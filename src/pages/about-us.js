import Link from 'next/link';
import SEO from '@/components/SEO';
import SectionHeading from '@/components/SectionHeading';
import MilestoneStats from '@/components/MilestoneStats';
import { MILESTONES } from '@/data/siteData';

export default function AboutUsPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Techneith — an Odoo development company based in Toronto, Canada with 5+ years of experience providing world-class ERP solutions."
        canonical="/about-us"
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 wave-bg">
          <img src="/images/wave-bg.png" alt="" className="w-full h-full object-cover opacity-30" aria-hidden="true" />
        </div>
        <div className="relative max-w-inner-content mx-auto px-6 lg:px-20 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center lg:justify-end">
              <img src="/images/team/artboard9.png" alt="About Techneith" className="max-w-md w-full" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-brand-navy font-display">About Us</h1>
              <p className="mt-2 flex items-center gap-1 text-lg text-gray-600">
                <img src="/images/icons/location.png" alt="" className="w-5 h-5" />
                Toronto, Canada
              </p>
              <p className="mt-6 text-gray-700 leading-relaxed">
                We believe that analytics, integration, transformation, and insights will be an essential
                part of any driven business, and we at Techneith are here to assist you with the complexity
                of integrating data as well as to provide various IT solutions. We provide World-class
                connectivity solutions that are powering the next era of driven business. Techneith&apos;s
                team offers Odoo and comprehensive IT solutions all over the world to make your life a
                little easier.
              </p>
              <a href="#milestones" className="inline-block mt-6 bg-white text-brand-blue font-semibold px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow">
                Know more ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeading title="What makes us different" />
          <div className="mt-8 space-y-4 text-gray-700 leading-relaxed">
            <p>
              The three T&apos;s — Trust, Transparency, and Total Commitment — are core values of Techneith, and
              they guarantee that our customers can always trust us. We have a committed team that makes sure
              you can utilise any of our products without facing any inconveniences.
            </p>
            <p>
              We offer consumers the most affordable solutions that they can rely on indefinitely. As a team,
              we are committed to providing you with the best solution possible because we firmly believe in
              what we do. We at Techneith have the most competitive costs with respect to the services provided
              by us when compared to our other competitors.
            </p>
            <p className="font-medium text-brand-navy">
              We at Techneith are the upcoming pioneers of the new era of data driven technology and IT solutions.
            </p>
          </div>
          <div className="flex justify-center mt-8">
            <Link href="/blogs" className="btn-secondary">Checkout Our Blogs</Link>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section id="milestones" className="py-20 bg-gray-50">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <SectionHeading title="Milestones" />
          <div className="mt-12">
            <MilestoneStats milestones={MILESTONES} />
          </div>
        </div>
      </section>

      {/* Our Objective */}
      <section className="py-20">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <SectionHeading title="Our Objective" />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Innovation',
                desc: 'We continuously innovate to deliver cutting-edge solutions that drive business growth and efficiency.',
                icon: '/images/icons/innovation.png',
              },
              {
                title: 'Quality',
                desc: 'Every product and service is built with attention to detail and adherence to the highest quality standards.',
                icon: '/images/icons/quality.png',
              },
              {
                title: 'Support',
                desc: 'Our dedicated support team ensures you get help whenever you need it, with response within 24 hours.',
                icon: '/images/icons/support.png',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl shadow-lg p-8 text-center card-hover">
                <div className="w-16 h-16 mx-auto mb-4">
                  <img src={item.icon} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xl font-semibold text-brand-navy mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
