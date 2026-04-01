"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [expandedMobile, setExpandedMobile] = useState(null);
  const timeoutRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setExpandedMobile(null);
    setActiveMenu(null);
  }, [router.asPath]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleMouseEnter = (menu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 200);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white shadow-sm"
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4 lg:px-8 h-16 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/images/techneith-logo.png"
              alt="Techneith"
              className="h-8 lg:h-14 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center justify-center flex-1">
            <ul className="flex flex-row gap-0">
              {/* Products */}
              <li
                className="relative"
                onMouseEnter={() => handleMouseEnter("products")}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/products"
                  className="block px-5 py-6 text-[16px] font-medium text-[#1a3454] hover:text-[#31537c] transition-all border-b-2 border-transparent hover:border-[#1a3454]"
                >
                  Products
                </Link>
                {activeMenu === "products" && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-full w-[860px] z-50"
                    onMouseEnter={() => handleMouseEnter("products")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white rounded-lg shadow-2xl border-t-2 border-[#529FF1] py-4 px-6 mt-0">
                      <h2 className="text-[#1a3454] text-2xl font-semibold py-2 my-2 border-b-2">
                        Featured Categories
                      </h2>
                      <div className="flex justify-center gap-8 mt-4">
                        {/* Connectors */}
                        <div className="bg-[#1a3454] p-4 max-w-[220px] rounded-lg">
                          <div className="pb-3 border-b-2 border-white/20 flex justify-between items-center">
                            <h3 className="text-lg text-white font-semibold">Connectors</h3>
                            <div className="bg-white rounded-lg p-1">
                              <img src="/images/plug.png" alt="connector" width={24} height={24} />
                            </div>
                          </div>
                          <ul className="text-white mt-3 space-y-3">
                            <li><a href="/products/odoo-power-bi-direct-connector/" className="hover:underline text-sm">PowerBI Odoo Direct Connector</a></li>
                            <li><a href="/products/tableau-direct-connector/" className="hover:underline text-sm">Tableau Odoo Direct Connector</a></li>
                            <li><a href="/products/odoo-power-bi-advanced-connector/" className="hover:underline text-sm">PowerBI Advanced Odoo Connector</a></li>
                            <li className="border-t border-white/20 pt-2"><a href="/products/" className="text-gray-400 hover:text-white text-sm">See All Products →</a></li>
                          </ul>
                        </div>

                        {/* Dashboards */}
                        <div className="p-4 max-w-[220px] rounded-lg">
                          <div className="pb-3 border-b-2 border-[#1a3454] flex justify-between items-center">
                            <h3 className="text-lg text-[#1a3454] font-semibold">Dashboards</h3>
                            <div className="bg-white rounded-lg p-1">
                              <img src="/images/dashboard.png" alt="dashboard" width={24} height={24} />
                            </div>
                          </div>
                          <ul className="text-[#333] mt-3 space-y-3">
                            <li><a href="/dashboards/budget-dashboard/" className="hover:text-[#1a3454] text-sm">Budget Dashboard</a></li>
                            <li><a href="/dashboards/sale-dashboard/" className="hover:text-[#1a3454] text-sm">Sale Dashboard</a></li>
                            <li><a href="/dashboards/odoo-profit-loss-dashboard-power-bi/" className="hover:text-[#1a3454] text-sm">Profit &amp; Loss Dashboard</a></li>
                            <li className="border-t border-gray-200 pt-2"><a href="/products" className="text-gray-400 hover:text-[#1a3454] text-sm">See All Products →</a></li>
                          </ul>
                        </div>

                        {/* Resources */}
                        <div className="p-4 max-w-[220px] rounded-lg">
                          <h3 className="text-lg text-[#1a3454] font-semibold pb-3 border-b-2 border-[#1a3454]">Resources</h3>
                          <ul className="text-[#333] mt-3 space-y-3">
                            <li><a href="/resources/odoo-power-bi-connector-installation-guide/" className="hover:text-[#1a3454] text-sm">Odoo PowerBI Connector Manual</a></li>
                            <li><a href="/static/images/manual/Tableau-Manual.pdf" download className="hover:text-[#1a3454] text-sm">Odoo Tableau Connector Manual</a></li>
                            <li><a href="/resources/data-model-guide/" className="hover:text-[#1a3454] text-sm">Odoo Data Model User Guide</a></li>
                          </ul>
                        </div>

                        {/* Contact CTA */}
                        <div className="flex flex-col justify-center items-center mx-4 max-w-[180px]">
                          <h3 className="text-lg font-semibold pb-3 text-center">Want to book a personal meeting?</h3>
                          <img src="/images/chat.png" alt="contact us" width={80} height={80} className="mt-2" />
                          <a href="/contact-us" className="bg-[#1a3454] text-white py-2 px-4 rounded-full mt-3 shadow-lg text-sm hover:bg-[#2a4a6a] transition-colors">Contact Us</a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              {/* Odoo Services */}
              <li
                className="relative"
                onMouseEnter={() => handleMouseEnter("services")}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/odoo-development"
                  className="block px-5 py-6 text-[16px] font-medium text-[#1a3454] hover:text-[#31537c] transition-all border-b-2 border-transparent hover:border-[#1a3454]"
                >
                  Odoo Services
                </Link>
                {activeMenu === "services" && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-full w-[750px] z-50"
                    onMouseEnter={() => handleMouseEnter("services")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white rounded-lg shadow-2xl border-t-2 border-[#529FF1] py-4 px-6 mt-0">
                      <h2 className="text-[#1a3454] text-2xl font-semibold py-2 my-2 border-b-2">
                        Top Services
                      </h2>
                      <div className="flex justify-center gap-8 mt-4">
                        {/* Dashboard Services */}
                        <div className="p-4 max-w-[220px] rounded-lg">
                          <h3 className="text-lg text-[#1a3454] font-semibold pb-3 border-b-2 border-[#1a3454]">Dashboard Services</h3>
                          <ul className="text-[#333] mt-3 space-y-3">
                            <li><a href="/odoo-development/#dashboards" className="hover:text-[#1a3454] text-sm">Plug &amp; Play Dashboards</a></li>
                            <li><a href="/odoo-development/#dashboards" className="hover:text-[#1a3454] text-sm">Custom Power BI Dashboards</a></li>
                            <li><a href="/odoo-development/#tech-dashboards" className="hover:text-[#1a3454] text-sm">Odoo Power BI Connection</a></li>
                          </ul>
                        </div>

                        {/* Odoo Services */}
                        <div className="p-4 max-w-[220px] rounded-lg">
                          <h3 className="text-lg text-[#1a3454] font-semibold pb-3 border-b-2 border-[#1a3454]">Odoo Services</h3>
                          <ul className="text-[#333] mt-3 space-y-3">
                            <li><a href="/odoo-development/#best-dev-company" className="hover:text-[#1a3454] text-sm">Odoo Implementation</a></li>
                            <li><a href="/odoo-development/#best-dev-company" className="hover:text-[#1a3454] text-sm">Odoo Customization</a></li>
                            <li><a href="/products/" className="hover:text-[#1a3454] text-sm">Odoo Connectors</a></li>
                            <li className="border-t border-gray-200 pt-2"><a href="/about-us/" className="text-gray-400 hover:text-[#1a3454] text-sm">Explore →</a></li>
                          </ul>
                        </div>

                        {/* React */}
                        <div className="p-4 max-w-[220px] rounded-lg">
                          <h3 className="text-lg text-[#1a3454] font-semibold pb-3 border-b-2 border-[#1a3454]">React</h3>
                          <ul className="text-[#333] mt-3 space-y-3">
                            <li><a href="/blogs/can-we-add-react-in-odoo/" className="hover:text-[#1a3454] text-sm">React Applications on Odoo</a></li>
                            <li><a href="/products/docket/" className="hover:text-[#1a3454] text-sm">React Projects</a></li>
                            <li className="border-t border-gray-200 pt-2"><a href="/contact-us/" className="text-gray-400 hover:text-[#1a3454] text-sm">Contact Us</a></li>
                          </ul>
                        </div>
                      </div>

                      {/* Expertise bar */}
                      <div className="flex justify-center items-center mt-4 pt-4 border-t border-gray-200">
                        <h3 className="text-lg font-semibold pr-4">Our Expertise</h3>
                        <div className="flex justify-center items-center gap-4">
                          <img src="/images/nav/odoo-logo.png" alt="Odoo" width={80} height={30} />
                          <img src="/images/nav/powerBi.png" alt="Power BI" width={80} height={30} />
                          <img src="/images/nav/tableauLogo.png" alt="Tableau" width={80} height={30} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              {/* Blogs */}
              <li
                className="relative"
                onMouseEnter={() => handleMouseEnter("blogs")}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/blogs"
                  className="block px-5 py-6 text-[16px] font-medium text-[#1a3454] hover:text-[#31537c] transition-all border-b-2 border-transparent hover:border-[#1a3454]"
                >
                  Blogs
                </Link>
                {activeMenu === "blogs" && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-full w-[820px] z-50"
                    onMouseEnter={() => handleMouseEnter("blogs")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white rounded-lg shadow-2xl border-t-2 border-[#529FF1] py-4 px-6 mt-0">
                      <h2 className="text-[#1a3454] text-2xl font-semibold py-2 my-2 border-b-2">
                        Popular Blogs
                      </h2>
                      <div className="flex justify-center gap-6 mt-4">
                        {/* Blog Card 1 */}
                        <a href="/blogs/how-to-connect-odoo-with-power-bi/" className="group">
                          <div className="flex flex-col justify-evenly items-center shadow-md border border-gray-100 my-2 py-4 px-3 max-w-[220px] rounded-lg hover:shadow-xl transition-shadow">
                            <img src="/images/power_bi_connector/biconnectorillustration.jpeg" alt="PowerBI Odoo" width={150} height={100} />
                            <h2 className="text-lg text-center py-3">How to connect PowerBI with Odoo?</h2>
                            <div className="bg-[#1a3454] rounded-lg py-2 px-4 text-white text-sm">Read Blog →</div>
                          </div>
                        </a>

                        {/* Blog Card 2 */}
                        <a href="/blogs/can-we-add-react-in-odoo/" className="group">
                          <div className="flex flex-col justify-evenly items-center shadow-md border border-gray-100 my-2 py-4 px-3 max-w-[220px] rounded-lg hover:shadow-xl transition-shadow">
                            <img src="/images/react.png" alt="React Odoo" width={150} height={100} />
                            <h2 className="text-lg text-center py-3">How to connect Odoo with React?</h2>
                            <div className="bg-[#1a3454] rounded-lg py-2 px-4 text-white text-sm">Read Blog →</div>
                          </div>
                        </a>

                        {/* Blog Card 3 */}
                        <a href="/blogs/business-intelligence-for-odoo-erp/" className="group">
                          <div className="flex flex-col justify-evenly items-center shadow-md border border-gray-100 my-2 py-4 px-3 max-w-[220px] rounded-lg hover:shadow-xl transition-shadow">
                            <img src="https://www.techneith.com/media/images/Power_BI_Desktop_0TsHvb0.png" alt="BI for Odoo" width={150} height={100} />
                            <h2 className="text-lg text-center py-3">Business Intelligence for Odoo ERP</h2>
                            <div className="bg-[#1a3454] rounded-lg py-2 px-4 text-white text-sm">Read Blog →</div>
                          </div>
                        </a>

                        {/* All Blogs CTA */}
                        <div className="flex flex-col justify-center items-center mx-2">
                          <a href="/blogs/" className="bg-[#1a3454] text-white py-3 px-4 rounded-md shadow-lg text-sm hover:bg-[#2a4a6a] transition-colors">
                            All Blogs →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              {/* About Us */}
              <li>
                <Link
                  href="/about-us"
                  className="block px-5 py-6 text-[16px] font-medium text-[#1a3454] hover:text-[#31537c] transition-all border-b-2 border-transparent hover:border-[#1a3454]"
                >
                  About&nbsp;Us
                </Link>
              </li>

              {/* Contact Us */}
              <li>
                <Link
                  href="/contact-us"
                  className="block px-5 py-6 text-[16px] font-medium text-[#1a3454] hover:text-[#31537c] transition-all border-b-2 border-transparent hover:border-[#1a3454]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          {/* Odoo Ready Partner Badge */}
          <div className="hidden lg:flex items-center px-3 py-2 rounded-full cursor-pointer relative">
            <img
              className="bg-black/10 rounded-lg shadow-md"
              src="https://odoocdn.com/openerp_website/static/src/img/assets/svg/odoo_ready_partners_rgb.svg"
              alt="Odoo Ready Partner"
              width={120}
              height={40}
            />
            <span className="relative flex h-3 w-3 -ml-1 -mt-8">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
            </span>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-[#1a3454]"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <nav className="absolute top-0 right-0 w-[280px] h-full bg-[#1a3454] overflow-y-auto">
            <div className="flex justify-between items-center p-5 border-b border-white/10">
              <span className="text-white text-xl font-bold">TECHNEITH</span>
              <button onClick={() => setMobileOpen(false)} className="text-white p-1" aria-label="Close menu">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <ul className="py-2">
              {/* Products */}
              <li>
                <button
                  onClick={() => setExpandedMobile(expandedMobile === "products" ? null : "products")}
                  className="w-full flex justify-between items-center px-6 py-3.5 text-white text-lg font-medium"
                >
                  Products
                  <svg className={`w-5 h-5 transition-transform ${expandedMobile === "products" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedMobile === "products" && (
                  <ul className="bg-white/5 py-2">
                    <li><a href="/products/odoo-power-bi-direct-connector/" className="block px-10 py-2 text-sm text-white/80 hover:text-white">PowerBI Odoo Direct Connector</a></li>
                    <li><a href="/products/tableau-direct-connector/" className="block px-10 py-2 text-sm text-white/80 hover:text-white">Tableau Odoo Direct Connector</a></li>
                    <li><a href="/products/odoo-power-bi-advanced-connector/" className="block px-10 py-2 text-sm text-white/80 hover:text-white">PowerBI Advanced Connector</a></li>
                    <li><a href="/dashboards/budget-dashboard/" className="block px-10 py-2 text-sm text-white/80 hover:text-white">Budget Dashboard</a></li>
                    <li><a href="/dashboards/sale-dashboard/" className="block px-10 py-2 text-sm text-white/80 hover:text-white">Sale Dashboard</a></li>
                    <li><a href="/products/" className="block px-10 py-2 text-sm text-gray-400 hover:text-white">See All Products →</a></li>
                  </ul>
                )}
              </li>

              {/* Odoo Services */}
              <li>
                <button
                  onClick={() => setExpandedMobile(expandedMobile === "services" ? null : "services")}
                  className="w-full flex justify-between items-center px-6 py-3.5 text-white text-lg font-medium"
                >
                  Odoo Services
                  <svg className={`w-5 h-5 transition-transform ${expandedMobile === "services" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedMobile === "services" && (
                  <ul className="bg-white/5 py-2">
                    <li><a href="/odoo-development/#dashboards" className="block px-10 py-2 text-sm text-white/80 hover:text-white">Plug &amp; Play Dashboards</a></li>
                    <li><a href="/odoo-development/#dashboards" className="block px-10 py-2 text-sm text-white/80 hover:text-white">Custom Power BI Dashboards</a></li>
                    <li><a href="/odoo-development/#best-dev-company" className="block px-10 py-2 text-sm text-white/80 hover:text-white">Odoo Implementation</a></li>
                    <li><a href="/odoo-development/#best-dev-company" className="block px-10 py-2 text-sm text-white/80 hover:text-white">Odoo Customization</a></li>
                    <li><a href="/blogs/can-we-add-react-in-odoo/" className="block px-10 py-2 text-sm text-white/80 hover:text-white">React on Odoo</a></li>
                    <li><a href="/about-us/" className="block px-10 py-2 text-sm text-gray-400 hover:text-white">Explore →</a></li>
                  </ul>
                )}
              </li>

              {/* Blogs */}
              <li>
                <a href="/blogs" className="block px-6 py-3.5 text-white text-lg font-medium hover:bg-white/5">Blogs</a>
              </li>

              {/* About Us */}
              <li>
                <a href="/about-us" className="block px-6 py-3.5 text-white text-lg font-medium hover:bg-white/5">About Us</a>
              </li>

              {/* Contact Us */}
              <li>
                <a href="/contact-us" className="block px-6 py-3.5 text-white text-lg font-medium hover:bg-white/5">Contact Us</a>
              </li>
            </ul>
          </nav>
        </div>
      )}

      {/* Spacer */}
      <div className="h-16 lg:h-[72px]" />
    </>
  );
}