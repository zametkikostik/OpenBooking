'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import {motion} from 'framer-motion';
import {Calendar, MapPin, Star, Clock} from 'lucide-react';

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  PAYMENT_LOCKED: 'bg-blue-100 text-blue-800',
  CHECKED_IN: 'bg-purple-100 text-purple-800',
  COMPLETED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

export default function BookingsPage({params}: {params: {locale: string}}) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    // Demo: empty bookings
    setLoading(false);
  }, []);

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
          <nav className="flex items-center gap-4">
            <Link href={`/${params.locale}/dashboard`} className="text-foreground/80 hover:text-foreground transition">Кабинет</Link>
            <Link href={`/${params.locale}/properties`} className="text-foreground/80 hover:text-foreground transition">Жильё</Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Мои бронирования</h1>
              <p className="text-muted-foreground">Управляйте своими поездками</p>
            </div>
            <Link href={`/${params.locale}/properties`} className="px-6 py-3 gradient-primary text-white rounded-xl font-medium hover:shadow-lg transition">
              + Новое бронирование
            </Link>
          </div>

          {bookings.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
              <h2 className="text-xl font-semibold mb-2">Нет бронирований</h2>
              <p className="text-muted-foreground mb-6">Найдите идеальное жильё для вашего путешествия</p>
              <Link href={`/${params.locale}/properties`} className="inline-block px-6 py-3 gradient-primary text-white rounded-xl font-medium hover:shadow-lg transition">
                Найти жильё
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <motion.div key={booking.id} initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="glass-card p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-xl bg-secondary flex items-center justify-center text-4xl">🏠</div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{booking.property_title}</h3>
                        <p className="text-muted-foreground flex items-center gap-2 mb-2">
                          <MapPin className="w-4 h-4" /> {booking.location}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {booking.dates}</span>
                          <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {booking.nights} ночей</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-2 ${statusColors[booking.status]}`}>{booking.status}</span>
                      <p className="text-2xl font-bold text-primary">${booking.total}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
