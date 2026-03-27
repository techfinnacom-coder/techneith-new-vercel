import Link from 'next/link';
import SEO from '@/components/SEO';

export default function Custom404() {
  return (
    <>
      <SEO title="Page Not Found" noindex />
      <section className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-brand-navy font-display">404</h1>
          <p className="text-xl text-gray-600 mt-4">Oops! Page not found.</p>
          <p className="text-gray-500 mt-2">The page you are looking for might have been removed or is temporarily unavailable.</p>
          <Link href="/" className="btn-primary mt-8 inline-block">
            Go to Home
          </Link>
        </div>
      </section>
    </>
  );
}
