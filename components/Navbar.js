// components/Navbar.js
import Link from 'next/link';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener?.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-indigo-600">
          <img src="/images/logo.png" alt="Ziongigi" className="h-8 w-auto" />
          Ziongigi
        </Link>
        <div className="space-x-4">
          <Link href="/products" className="hover:text-indigo-600">Products</Link>
          {!user ? (
            <>
              <Link href="/login" className="hover:text-indigo-600">Login</Link>
              <Link href="/register/buyer" className="btn-primary">Sign Up</Link>
            </>
          ) : (
            <>
              <Link href="/seller/dashboard" className="hover:text-indigo-600">Sell</Link>
              <Link href="/buyer/orders" className="hover:text-indigo-600">Orders</Link>
              <button onClick={handleLogout} className="text-red-600">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}