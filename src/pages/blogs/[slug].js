import { useRouter } from 'next/router';
import Link from 'next/link';
import SEO from '@/components/SEO';
import { BLOGS } from '@/data/siteData';

export async function getStaticPaths() {
  const paths = BLOGS.map((b) => ({ params: { slug: b.slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const blog = BLOGS.find((b) => b.slug === params.slug);
  if (!blog) return { notFound: true };
  return { props: { blog } };
}

export default function BlogDetailPage({ blog }) {
  const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <SEO
        title={blog.title}
        description={blog.excerpt}
        canonical={`/blogs/${blog.slug}`}
        ogType="article"
      />

      <article className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-brand-navy">Home</Link>
            <span>/</span>
            <Link href="/blogs" className="hover:text-brand-navy">Blogs</Link>
            <span>/</span>
            <span className="text-gray-700 truncate">{blog.title}</span>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <span className="inline-block bg-brand-navy text-white text-xs font-medium px-3 py-1 rounded-full mb-4">
              {blog.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-brand-navy font-display leading-tight">
              {blog.title}
            </h1>
            <div className="flex items-center gap-3 text-sm text-gray-500 mt-4">
              <time dateTime={blog.date}>{formattedDate}</time>
              <span>·</span>
              <span>{blog.readTime}</span>
            </div>
          </div>

          {/* Featured image */}
          <div className="rounded-xl overflow-hidden mb-10 bg-gray-100">
            <img src={blog.image} alt={blog.title} className="w-full h-64 md:h-80 object-cover" />
          </div>

          {/* Content placeholder */}
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <p>{blog.excerpt}</p>
            <p className="mt-6 p-6 bg-gray-50 rounded-lg text-sm text-gray-500 italic">
              Full blog content will be added here. This is a placeholder for the &ldquo;{blog.title}&rdquo; article.
            </p>
          </div>

          {/* Back link */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link href="/blogs" className="text-brand-blue hover:text-brand-navy font-medium transition-colors">
              ← Back to all blogs
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
