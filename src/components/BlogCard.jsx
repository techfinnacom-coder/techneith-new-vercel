import Link from 'next/link';

export default function BlogCard({ blog }) {
  const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-md card-hover group">
      <Link href={`/blogs/${blog.slug}`} className="block">
        <div className="relative h-48 bg-gray-100 overflow-hidden">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 bg-brand-navy text-white text-xs font-medium px-3 py-1 rounded-full">
            {blog.category}
          </span>
        </div>
      </Link>
      <div className="p-5">
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <time dateTime={blog.date}>{formattedDate}</time>
          <span>·</span>
          <span>{blog.readTime}</span>
        </div>
        <Link href={`/blogs/${blog.slug}`}>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-brand-blue transition-colors leading-snug">
            {blog.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-600 line-clamp-2">{blog.excerpt}</p>
        <Link
          href={`/blogs/${blog.slug}`}
          className="inline-block mt-4 text-sm font-medium text-brand-blue hover:text-brand-navy transition-colors"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}
