// pages/admin/dashboard.js
import ProtectedRoute from '../../components/ProtectedRoute';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    sellers: 0, buyers: 0, affiliates: 0,
    pendingProducts: 0, pendingSellers: 0, openDisputes: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      const { count: sellers } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'seller');
      const { count: buyers } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'buyer');
      const { count: affiliates } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'affiliate');
      const { count: pendingProducts } = await supabase.from('products').select('*', { count: 'exact', head: true }).eq('status', 'pending');
      const { count: pendingSellers } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'seller').eq('verification_status', 'pending');
      const { count: openDisputes } = await supabase.from('disputes').select('*', { count: 'exact', head: true }).eq('status', 'open');
      const { data: orders } = await supabase.from('orders').select('amount');
      const totalRevenue = orders?.reduce((sum, o) => sum + o.amount, 0) || 0;

      setStats({ sellers, buyers, affiliates, pendingProducts, pendingSellers, openDisputes, totalRevenue });
    };
    fetchStats();
  }, []);

  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <div className="min-h-screen bg-gray-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow p-4 border-l-4 border-indigo-500"><p className="text-gray-500">Sellers</p><p className="text-2xl font-bold">{stats.sellers}</p></div>
            <div className="bg-white rounded-xl shadow p-4 border-l-4 border-green-500"><p className="text-gray-500">Buyers</p><p className="text-2xl font-bold">{stats.buyers}</p></div>
            <div className="bg-white rounded-xl shadow p-4 border-l-4 border-yellow-500"><p className="text-gray-500">Affiliates</p><p className="text-2xl font-bold">{stats.affiliates}</p></div>
            <div className="bg-white rounded-xl shadow p-4 border-l-4 border-red-500"><p className="text-gray-500">Total Revenue</p><p className="text-2xl font-bold">${stats.totalRevenue.toFixed(2)}</p></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-xl shadow"><p className="font-semibold">📦 Pending Products</p><p className="text-3xl font-bold text-orange-500">{stats.pendingProducts}</p><a href="/admin/products/moderation" className="text-indigo-600 text-sm">Review →</a></div>
            <div className="bg-white p-4 rounded-xl shadow"><p className="font-semibold">👥 Pending Sellers</p><p className="text-3xl font-bold text-orange-500">{stats.pendingSellers}</p><a href="/admin/sellers/applications" className="text-indigo-600 text-sm">Review →</a></div>
            <div className="bg-white p-4 rounded-xl shadow"><p className="font-semibold">⚖️ Open Disputes</p><p className="text-3xl font-bold text-red-500">{stats.openDisputes}</p><a href="/admin/disputes" className="text-indigo-600 text-sm">Resolve →</a></div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}