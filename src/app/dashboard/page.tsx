'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { Profile } from '@/types/database';

export default function DashboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/auth/login');
        return;
      }

      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      setProfile(data);
      setLoading(false);
    };

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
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
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            OpenBooking
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600 dark:text-gray-300">
              {profile?.email} ({profile?.role})
            </span>
            <button
              onClick={handleLogout}
              className="text-red-600 hover:text-red-700"
            >
              Выйти
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Navigation Cards */}
          {profile?.role === 'host' && (
            <>
              <DashboardCard
                title="Мои объекты"
                description="Управление недвижимостью"
                href="/dashboard/properties"
                icon="🏠"
              />
              <DashboardCard
                title="Бронирования"
                description="Управление бронями"
                href="/dashboard/bookings"
                icon="📅"
              />
              <DashboardCard
                title="Кошелёк"
                description="Escrow баланс"
                href="/dashboard/wallet"
                icon="💰"
              />
            </>
          )}

          {profile?.role === 'client' && (
            <>
              <DashboardCard
                title="Найти жильё"
                description="Поиск недвижимости"
                href="/properties"
                icon="🔍"
              />
              <DashboardCard
                title="Мои брони"
                description="История бронирований"
                href="/dashboard/bookings"
                icon="📋"
              />
              <DashboardCard
                title="Кошелёк"
                description="Escrow баланс"
                href="/dashboard/wallet"
                icon="💳"
              />
            </>
          )}

          {profile?.role === 'admin' && (
            <>
              <DashboardCard
                title="Пользователи"
                description="Управление пользователями"
                href="/admin/users"
                icon="👥"
              />
              <DashboardCard
                title="Транзакции"
                description="Все транзакции"
                href="/admin/transactions"
                icon="💸"
              />
              <DashboardCard
                title="Модерация"
                description="Проверка объектов"
                href="/admin/moderation"
                icon="✅"
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

function DashboardCard({ title, description, href, icon }: { title: string; description: string; href: string; icon: string }) {
  return (
    <a
      href={href}
      className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition"
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </a>
  );
}
