const { PRODUCTS, BLOGS } = require('../data/siteData');

const SITE_URL = 'https://techneith.com';

function generateSitemap() {
  const staticPages = [
    { url: '/', priority: '1.0', changefreq: 'weekly' },
    { url: '/products', priority: '0.9', changefreq: 'weekly' },
    { url: '/odoo-services', priority: '0.8', changefreq: 'monthly' },
    { url: '/blogs', priority: '0.8', changefreq: 'weekly' },
    { url: '/about-us', priority: '0.7', changefreq: 'monthly' },
    { url: '/contact-us', priority: '0.7', changefreq: 'monthly' },
  ];

  const productPages = PRODUCTS.map((p) => ({
    url: `/products/${p.slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  }));

  const blogPages = BLOGS.map((b) => ({
    url: `/blogs/${b.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
  }));

  const allPages = [...staticPages, ...productPages, ...blogPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return xml;
}

// This can be used in getServerSideProps or as a build script
module.exports = { generateSitemap };
