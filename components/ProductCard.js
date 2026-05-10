import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <div className="p-4">
        <h3 className="text-lg font-bold">{product.title}</h3>
        <p className="text-gray-600 text-sm truncate">{product.description}</p>
        <div className="mt-2 flex justify-between items-center">
          <span className="text-indigo-600 font-bold">${product.price_usd}</span>
          <Link href={`/product/${product.id}`} className="btn-primary text-sm py-1 px-3">View</Link>
        </div>
      </div>
    </div>
  );
}