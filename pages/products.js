// pages/products.js
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      let query = supabase.from('products').select('*').eq('status', 'approved');
      if (search) query = query.ilike('title', `%${search}%`);
      if (category) query = query.eq('category', category);
      const { data } = await query;
      setProducts(data || []);
      setLoading(false);
    };
    const fetchCategories = async () => {
      const { data } = await supabase.from('products').select('category');
      const unique = [...new Set(data?.map(p => p.category).filter(Boolean))];
      setCategories(unique);
    };
    fetchProducts();
    fetchCategories();
  }, [search, category]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        <aside className="w-full md:w-64 bg-white p-4 rounded-lg shadow">
          <input type="text" placeholder="Search..." className="input mb-4" value={search} onChange={e => setSearch(e.target.value)} />
          <h3 className="font-bold mb-2">Categories</h3>
          {categories.map(cat => (
            <label key={cat} className="block">
              <input type="radio" name="category" value={cat} onChange={() => setCategory(cat)} /> {cat}
            </label>
          ))}
          <button onClick={() => setCategory('')} className="text-sm text-indigo-600 mt-2">Clear</button>
        </aside>
        <div className="flex-1">
          {loading ? <p>Loading...</p> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}