import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '../lib/supabase';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('status', 'approved')
        .limit(6);
      setFeaturedProducts(data || []);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-20 rounded-2xl mb-12 text-center animate-fade-in">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to Ziongigi</h1>
        <p className="text-xl mb-8">Buy and sell digital products – instantly, globally, securely.</p>
        <Link href="/products" className="bg-white text-indigo-600 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition">
          Explore Marketplace
        </Link>
      </section>

      {/* Featured Products */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-center">🔥 Featured for You</h2>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <div key={i} className="card h-40 animate-pulse bg-gray-200"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredProducts.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="bg-gray-100 py-12 rounded-xl text-center">
        <h2 className="text-3xl font-bold mb-8">How Ziongigi Works</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div>🔍 Find digital products</div>
          <div>💳 Pay securely with Paystack</div>
          <div>📥 Instant download</div>
        </div>
      </section>
    </div>
  );
}