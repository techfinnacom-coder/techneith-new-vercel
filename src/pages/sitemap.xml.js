import { PRODUCTS, BLOGS, SITE_CONFIG } from '@/data/siteData';

function generateSiteMap() {
  const staticPages = ['', '/products', '/odoo-services', '/blogs', '/about-us', '/contact-us'];
  const productPages = PRODUCTS.map((p) => `/products/${p.slug}`);
  const blogPages = BLOGS.map((b) => `/blogs/${b.slug}`);
  const allPages = [...staticPages, ...productPages, ...blogPages];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (url) => `  <url>
    <loc>${SITE_CONFIG.url}${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>`;
}

export async function getServerSideProps({ res }) {
  const sitemap = generateSiteMap();
  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
