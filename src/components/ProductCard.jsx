import Link from 'next/link';
import StarRating from './StarRating';

export default function ProductCard({ product }) {
  return (
    <div className="relative flex w-full max-w-xs flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-md card-hover">
      <Link href={`/products/${product.slug}`} className="relative mx-3 mt-3 flex h-56 overflow-hidden rounded-lg bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-4"
          loading="lazy"
        />
        {product.isBestSeller && (
          <span className="absolute top-2 left-2 bg-brand-orange text-white text-xs font-bold px-2.5 py-1 rounded-full">
            Best Seller
          </span>
        )}
      </Link>

      <div className="flex flex-col flex-1 px-5 pt-4 pb-5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-lg font-semibold text-gray-900 leading-snug hover:text-brand-blue transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">${product.price}</span>
          <div className="flex flex-col items-end gap-1">
            <StarRating rating={product.rating} count={product.ratingCount} />
            <span className="text-xs text-gray-500">{product.users} users</span>
          </div>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-4 flex items-center justify-center rounded-lg bg-brand-navy px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-brand-navyLight transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
