'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import {motion} from 'framer-motion';
import {Home, Calendar, Wallet, LogOut, User, Settings, Star} from 'lucide-react';

export default function DashboardPage({params}: {params: {locale: string}}) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({name: 'Гость', email: 'guest@example.com'});

  useEffect(() => {
    // Demo: simulate auth check
    setTimeout(() => setLoading(false), 500);
  }, []);

  const handleLogout = () => {
    router.push(`/${params.locale}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href={`/${params.locale}`} className="flex items-center gap-2">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <span className="text-2xl font-bold text-gradient hidden sm:block">OpenBooking</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-sm">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-secondary transition">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Выйти</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="md:col-span-1">
            <div className="glass-card p-4 space-y-2 sticky top-24">
              <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium">
                <Home className="w-5 h-5" /> Обзор
              </Link>
              <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary transition">
                <Calendar className="w-5 h-5" /> Бронирования
              </Link>
              <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary transition">
                <Wallet className="w-5 h-5" /> Кошелёк
              </Link>
              <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary transition">
                <Star className="w-5 h-5" /> Отзывы
              </Link>
              <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary transition">
                <Settings className="w-5 h-5" /> Настройки
              </Link>
            </div>
          </aside>

          {/* Main Content */}
          <section className="md:col-span-3 space-y-6">
            {/* Welcome */}
            <div className="glass-card p-6">
              <h1 className="text-2xl font-bold mb-2">Добро пожаловать, {user.name}! 👋</h1>
              <p className="text-muted-foreground">Управляйте своими бронированиями и настройками</p>
            </div>

            {/* Stats */}
            <div className="grid sm:grid-cols-3 gap-4">
              <StatCard title="Бронирования" value="0" icon={Calendar} color="from-blue-500 to-cyan-500" />
              <StatCard title="Потрачено" value="$0" icon={Wallet} color="from-green-500 to-emerald-500" />
              <StatCard title="Отзывы" value="0" icon={Star} color="from-amber-500 to-orange-500" />
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-4">Быстрые действия</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Link href={`/${params.locale}/properties`} className="p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition">
                  <h3 className="font-semibold mb-1">Найти жильё</h3>
                  <p className="text-sm text-muted-foreground">Посмотреть все объекты</p>
                </Link>
                <Link href="#" className="p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition">
                  <h3 className="font-semibold mb-1">Добавить объект</h3>
                  <p className="text-sm text-muted-foreground">Стать хостом</p>
                </Link>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-4">Последние бронирования</h2>
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>У вас пока нет бронирований</p>
                <Link href={`/${params.locale}/properties`} className="text-primary hover:underline mt-2 inline-block">Найти жильё →</Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function StatCard({ title, value, icon: Icon, color }: { title: string; value: string; icon: any; color: string }) {
  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </div>
    </div>
  );
}
