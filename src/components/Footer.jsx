import Link from 'next/link';
import { SITE_CONFIG } from '@/data/siteData';

const footerSections = [
  {
    title: 'Services',
    links: [
      { label: 'Odoo Customization', href: '/odoo-services' },
      { label: 'Power BI Dashboards', href: '/products/odoo-power-bi-direct-connector' },
      { label: 'Odoo Implementation', href: '/odoo-services' },
      { label: 'Custom Odoo Modules', href: '/odoo-services' },
      { label: 'IT Solutions', href: '/odoo-services' },
    ],
  },
  {
    title: 'Quick Links',
    links: [
      { label: 'Power BI Odoo Direct Connector', href: '/products/odoo-power-bi-direct-connector' },
      { label: 'Blogs', href: '/blogs' },
      { label: 'Products', href: '/products' },
      { label: 'About Us', href: '/about-us' },
    ],
  },
  {
    title: 'Popular Links',
    links: [
      { label: 'Can we add react in Odoo?', href: '/blogs/can-we-add-react-in-odoo' },
      { label: 'How to connect odoo with PowerBI?', href: '/blogs/how-to-connect-odoo-with-power-bi' },
      { label: 'Business Intelligence for Odoo ERP', href: '/blogs/business-intelligence-for-odoo-erp' },
      { label: 'PowerBI Dashboards for Odoo Data', href: '/blogs/power-bi-dashboards-for-odoo-data' },
      { label: 'Buck Gardner PowerBI Dashboard', href: '/blogs/buck-gardner-power-bi-dashboard-case-study' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative">
      <div className="w-full h-full -z-10 bottom-0 absolute footer-effect" />

      <div className="max-w-inner-content mx-auto px-4 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="flex flex-col items-center sm:items-start">
            <Link href="/">
              <img src="/images/techneith-logo.png" alt="Techneith" className="h-10 w-auto" />
            </Link>
            <ul className="mt-4 space-y-1 text-sm text-center sm:text-left">
              <li><span className="font-bold">Location:</span> {SITE_CONFIG.location}</li>
              <li><span className="font-bold">Contact:</span> {SITE_CONFIG.email}</li>
            </ul>
          </div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h2 className="font-semibold text-lg text-brand-navy mb-4 uppercase">{section.title}</h2>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-gray-600 hover:text-brand-navy transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Social + Copyright */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-inner-content mx-auto px-4 py-4 flex flex-col items-center gap-3">
          <div className="flex gap-4">
            <SocialLink href={`mailto:${SITE_CONFIG.email}`} label="Email" icon="/images/social/email.png" />
            <SocialLink href={SITE_CONFIG.social.instagram} label="Instagram" icon="/images/social/instagram.png" />
            <SocialLink href={SITE_CONFIG.social.twitter} label="Twitter" icon="/images/social/twitter.png" />
            <SocialLink href={SITE_CONFIG.social.linkedin} label="LinkedIn" icon="/images/social/linkedin.png" />
            <SocialLink href={SITE_CONFIG.social.facebook} label="Facebook" icon="/images/social/facebook.png" />
          </div>
          <p className="text-sm text-gray-500 text-center">{SITE_CONFIG.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, icon }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
      <img src={icon} alt={label} className="w-5 h-5 opacity-60 hover:opacity-100 transition-opacity" />
    </a>
  );
}
