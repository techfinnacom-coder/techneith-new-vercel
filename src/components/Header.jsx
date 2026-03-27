import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { NAV_LINKS } from '@/data/siteData';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setExpandedMobile(null);
  }, [router.asPath]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white shadow-sm'}`}>
        <div className="max-w-inner-content mx-auto flex items-center justify-between px-4 lg:px-8 h-16 lg:h-[72px]">
          <Link href="/" className="flex items-center shrink-0" aria-label="Techneith Home">
            <img src="/images/techneith-logo.png" alt="Techneith" className="h-8 lg:h-10 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_LINKS.map((link) =>
              link.megamenu ? (
                <div key={link.label} className="nav-item-megamenu relative">
                  <Link href={link.href} className={`px-4 py-5 text-[15px] font-medium transition-colors hover:text-brand-blue ${router.pathname.startsWith(link.href) ? 'text-brand-blue' : 'text-brand-navy'}`}>
                    {link.label}
                  </Link>
                  <MegaMenu categories={link.categories} />
                </div>
              ) : (
                <Link key={link.label} href={link.href} className={`px-4 py-5 text-[15px] font-medium transition-colors hover:text-brand-blue ${router.pathname === link.href ? 'text-brand-blue' : 'text-brand-navy'}`}>
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:block">
            <img src="/images/odoo-ready-partner.png" alt="Odoo Ready Partner" className="h-10 w-auto" />
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-brand-navy" aria-label="Toggle menu" aria-expanded={mobileOpen}>
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <nav className="absolute top-0 right-0 w-[280px] h-full bg-brand-navy overflow-y-auto">
            <div className="flex justify-between items-center p-5 border-b border-white/10">
              <span className="text-white text-xl font-display font-bold">TECHNEITH</span>
              <button onClick={() => setMobileOpen(false)} className="text-white p-1" aria-label="Close menu">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <ul className="py-2">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  {link.megamenu ? (
                    <>
                      <button onClick={() => setExpandedMobile(expandedMobile === link.label ? null : link.label)} className="w-full flex justify-between items-center px-6 py-3.5 text-white text-lg font-medium">
                        {link.label}
                        <svg className={`w-5 h-5 transition-transform ${expandedMobile === link.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </button>
                      {expandedMobile === link.label && (
                        <ul className="bg-white/5 py-2">
                          {link.categories.flatMap((cat) => cat.items.map((item) => (
                            <li key={item.href}>
                              <Link href={item.href} className={`block px-10 py-2 text-sm ${item.muted ? 'text-gray-400' : 'text-white/80'} hover:text-white`}>{item.label}</Link>
                            </li>
                          )))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link href={link.href} className="block px-6 py-3.5 text-white text-lg font-medium hover:bg-white/5">{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}

      <div className="h-16 lg:h-[72px]" />
    </>
  );
}

function MegaMenu({ categories }) {
  return (
    <div className="megamenu left-1/2 -translate-x-1/2 w-[680px]">
      <div className="bg-white rounded-b-xl shadow-2xl border-t-2 border-brand-blue p-6">
        <div className="grid grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div key={cat.title} className={`rounded-lg p-4 ${cat.highlight ? 'bg-brand-navy' : 'bg-gray-50'}`}>
              <h3 className={`text-base font-semibold mb-3 pb-2 border-b ${cat.highlight ? 'text-white border-white/20' : 'text-brand-navy border-gray-200'}`}>{cat.title}</h3>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={`block text-sm py-1 transition-colors ${cat.highlight ? (item.muted ? 'text-gray-400 hover:text-gray-200' : 'text-white/80 hover:text-white') : (item.muted ? 'text-gray-400 hover:text-gray-600' : 'text-gray-700 hover:text-brand-navy')}`}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
