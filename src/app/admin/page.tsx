'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

interface User {
  id: string;
  email: string;
  role: string;
  created_at: string;
}

interface Transaction {
  id: string;
  booking_id: string;
  amount: number;
  type: string;
  status: string;
  created_at: string;
}

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, [router]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push('/auth/login');
      return;
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    loadData();
  };

  const loadData = async () => {
    const [usersRes, transactionsRes] = await Promise.all([
      fetch('/api/admin/users'),
      fetch('/api/admin/transactions'),
    ]);

    if (usersRes.ok) {
      const data = await usersRes.json();
      setUsers(data);
    }

    if (transactionsRes.ok) {
      const data = await transactionsRes.json();
      setTransactions(data);
    }

    setLoading(false);
  };

  const updateUserRole = async (userId: string, newRole: string) => {
    const response = await fetch(`/api/admin/users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: newRole }),
    });

    if (response.ok) {
      loadData();
    } else {
      alert('Ошибка обновления роли');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 py-4">
          <Link href="/dashboard" className="text-primary-600 hover:text-primary-700">
            ← В панель управления
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-4">
            Админ-панель
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <StatCard title="Пользователей" value={users.length} icon="👥" />
          <StatCard title="Транзакций" value={transactions.length} icon="💸" />
          <StatCard
            title="Общий объём"
            value={`$${transactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2)}`}
            icon="💰"
          />
        </div>

        {/* Users Table */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Пользователи
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-gray-700">
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Роль</th>
                  <th className="text-left py-3 px-4">Дата регистрации</th>
                  <th className="text-left py-3 px-4">Действия</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b dark:border-gray-700">
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4">
                      <select
                        value={user.role}
                        onChange={(e) => updateUserRole(user.id, e.target.value)}
                        className="border rounded px-2 py-1 dark:bg-gray-700 dark:border-gray-600"
                      >
                        <option value="client">Клиент</option>
                        <option value="host">Хост</option>
                        <option value="admin">Админ</option>
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-red-600 hover:text-red-700 text-sm">
                        Заблокировать
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Transactions Table */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Транзакции
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-gray-700">
                  <th className="text-left py-3 px-4">ID</th>
                  <th className="text-left py-3 px-4">Бронь</th>
                  <th className="text-left py-3 px-4">Тип</th>
                  <th className="text-left py-3 px-4">Сумма</th>
                  <th className="text-left py-3 px-4">Статус</th>
                  <th className="text-left py-3 px-4">Дата</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id} className="border-b dark:border-gray-700">
                    <td className="py-3 px-4 font-mono text-xs">
                      {tx.id.substring(0, 8)}...
                    </td>
                    <td className="py-3 px-4 font-mono text-xs">
                      {tx.booking_id?.substring(0, 8)}...
                    </td>
                    <td className="py-3 px-4">{tx.type}</td>
                    <td className="py-3 px-4 font-semibold">
                      ${tx.amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        tx.status === 'COMPLETED'
                          ? 'bg-green-100 text-green-800'
                          : tx.status === 'FAILED'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {new Date(tx.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: string | number; icon: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">{title}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}
