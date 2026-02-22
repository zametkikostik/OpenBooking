'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { Booking, BookingStatus } from '@/types/database';
import Link from 'next/link';

const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Ожидает оплаты',
  PAYMENT_LOCKED: 'Оплачено (Escrow)',
  CHECKED_IN: 'Заселён',
  COMPLETED: 'Завершено',
  SETTLED: 'Выплачено',
  CANCELLED: 'Отменено',
  REFUNDED: 'Возвращено',
};

const STATUS_COLORS: Record<BookingStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  PAYMENT_LOCKED: 'bg-blue-100 text-blue-800',
  CHECKED_IN: 'bg-purple-100 text-purple-800',
  COMPLETED: 'bg-green-100 text-green-800',
  SETTLED: 'bg-gray-100 text-gray-800',
  CANCELLED: 'bg-red-100 text-red-800',
  REFUNDED: 'bg-orange-100 text-orange-800',
};

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string>('');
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

    setUserRole(profile?.role || '');
    loadBookings();
  };

  const loadBookings = async () => {
    const response = await fetch('/api/bookings');
    const data = await response.json();
    
    if (response.ok) {
      setBookings(data);
    }
    
    setLoading(false);
  };

  const updateStatus = async (bookingId: string, newStatus: BookingStatus) => {
    const response = await fetch(`/api/bookings/${bookingId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });

    if (response.ok) {
      loadBookings();
    } else {
      const error = await response.json();
      alert(`Ошибка: ${error.error}`);
    }
  };

  const getNextStatuses = (currentStatus: BookingStatus): BookingStatus[] => {
    const transitions: Record<BookingStatus, BookingStatus[]> = {
      PENDING: ['PAYMENT_LOCKED', 'CANCELLED'],
      PAYMENT_LOCKED: ['CHECKED_IN', 'CANCELLED', 'REFUNDED'],
      CHECKED_IN: ['COMPLETED'],
      COMPLETED: ['SETTLED'],
      SETTLED: [],
      CANCELLED: [],
      REFUNDED: [],
    };
    return transitions[currentStatus] || [];
  };

  const canTransition = (status: BookingStatus): boolean => {
    if (userRole === 'admin') return true;
    return getNextStatuses(status).length > 0;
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
            Мои бронирования
          </h1>
        </div>
      </header>

      {/* Bookings List */}
      <main className="container mx-auto px-4 py-8">
        {bookings.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Нет активных бронирований
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                userRole={userRole}
                onUpdateStatus={updateStatus}
                canTransition={canTransition}
                getNextStatuses={getNextStatuses}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function BookingCard({
  booking,
  userRole,
  onUpdateStatus,
  canTransition,
  getNextStatuses,
}: {
  booking: Booking;
  userRole: string;
  onUpdateStatus: (id: string, status: BookingStatus) => void;
  canTransition: (status: BookingStatus) => boolean;
  getNextStatuses: (status: BookingStatus) => BookingStatus[];
}) {
  const nextStatuses = getNextStatuses(booking.status);
  const canUpdate = canTransition(booking.status);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {booking.property_id}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Заезд: {new Date(booking.check_in).toLocaleDateString()} |
            Выезд: {new Date(booking.check_out).toLocaleDateString()}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${STATUS_COLORS[booking.status]}`}>
          {STATUS_LABELS[booking.status]}
        </span>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            ${booking.total_price}
          </p>
          <p className="text-sm text-gray-500">
            Гостей: {booking.guest_count || 1}
          </p>
        </div>

        {canUpdate && nextStatuses.length > 0 && (
          <div className="flex gap-2">
            {nextStatuses.map((status) => (
              <button
                key={status}
                onClick={() => onUpdateStatus(booking.id, status)}
                className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition text-sm"
              >
                {STATUS_LABELS[status]}
              </button>
            ))}
          </div>
        )}
      </div>

      {booking.special_requests && (
        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            <strong>Пожелания:</strong> {booking.special_requests}
          </p>
        </div>
      )}
    </div>
  );
}
