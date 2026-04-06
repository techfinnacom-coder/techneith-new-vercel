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
                <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 96 960 960" width="24">
                  <path d="M480.089 566Q509 566 529.5 545.411q20.5-20.588 20.5-49.5Q550 467 529.411 446.5q-20.588-20.5-49.5-20.5Q451 426 430.5 446.589q-20.5 20.588-20.5 49.5Q410 525 430.589 545.5q20.588 20.5 49.5 20.5ZM480 897q133-121 196.5-219.5T740 504q0-117.79-75.292-192.895Q589.417 236 480 236t-184.708 75.105Q220 386.21 220 504q0 75 65 173.5T480 897Zm0 79Q319 839 239.5 721.5T160 504q0-150 96.5-239T480 176q127 0 223.5 89T800 504q0 100-79.5 217.5T480 976Zm0-472Z"></path>
                </svg>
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

   

      {/* CEO Corner */}
      <section id="values" className="w-full hidden md:block mt-24">
      <h2 className="text-center my-16 text-[#1A3454] drop-shadow-xl text-4xl font-bold">Our Objective</h2>
      <div className="grid h-[400px] lg:px-44 grid-cols-2 ">
        <div className="left border-r-2 border-dashed border-gray-500">
          <div data-aos="flip-right" className="bg-white shadow-lg mx-5 lg:mx-10 pb-4 px-5 mt-10 mission aos-init aos-animate">
            <h4 className="py-2 drop-shadow-md text-gray-800 text-xl md:text-2xl font-bold">Our Goal</h4>
            <p className="text-sm lg:text-lg">
              “Simplifying complexity” is our motto at Techneith where we ensure that through our various IT solutions
              we
              can make your life easier.
            </p>
          </div>
        </div>

        <div className="right relative border-dashed border-l-2 border-gray-500">
          <div data-aos="flip-left" className="bg-white absolute bottom-10 shadow-lg mx-5 lg:mx-10 pb-4 px-5 mt-10 mission aos-init aos-animate">
            <h4 className="py-2 text-gray-800 text-xl md:text-2xl drop-shadow-md font-bold">Our Vision</h4>
            <p className="text-sm lg:text-lg">
              Our mission is to revolutionise the way organisations use technology to promote development and success.
              To
              establish ourselves as the industry's premier supplier of cutting-edge IT solutions that help businesses
              succeed. To create a world where technology is available and cost-effective for organisations of all
              sizes.
            </p>
          </div>
        </div>
      </div>
    </section>
    <div className="mx-5 lg:mx-24 xl:mx-52 flex flex-col lg:flex-row justify-center items-center">

          <img className="w-[175px] shadow-xl rounded-full" loading="lazy" src="/images/team/nikhil.jpeg" alt="nikhil"/>

          <div className=" mt-6  lg:ml-6">
            <div data-aos="fade" className="flex items-center gap-3 aos-init aos-animate">
              <div className="w-full">
                <h5 className="text-2xl text-center lg:text-start text-[#1A3454] font-bold">Nikhil Agarwal</h5>
                <p className="text-center lg:text-start font-semibold">CEO &amp; Founder</p>
              </div>
            </div>
            <p data-aos="fade-up" className="mt-4 text-justify md:mt-1 lg:text-start aos-init aos-animate">Nikhil started his journey as a solo
              freelancer back in 2017 and with perseverance and commitment he continued working on different projects
              until he stumbled upon Odoo and decided to keep building on odoo ecosystem. Slowly the team started
              expanding and he wanted to work on innovative ideas which can impact positively the Odoo domain. Having
              worked with many customers and helping them implement odoo in the organization and with a solid team to
              prepare data analytics connectors such as Tableau, Power BI, he is sure make a mark in the industry and
              offer professional services which actually benefit the customer.
              <br/> In his free time he enjoys travelling, learning music and making friends at events.
            </p>
          </div>
        </div>
    </>
  );
}
