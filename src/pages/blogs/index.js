import SEO from '@/components/SEO';
import SectionHeading from '@/components/SectionHeading';
import BlogCard from '@/components/BlogCard';
import { BLOGS } from '@/data/siteData';

export default function BlogsPage() {
  return (
    <>
      <SEO
        title="Blogs"
        description="Read the latest articles about Odoo development, Power BI integration, React with Odoo, and business intelligence solutions from Techneith."
        canonical="/blogs"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-inner-content mx-auto px-6 lg:px-20">
          <SectionHeading
            title="Our Blogs"
            subtitle="Insights, tutorials, and case studies from the Techneith team."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOGS.map((blog) => (
              <BlogCard key={blog.slug} blog={blog} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
