'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import type { Booking, BookingStatus } from '@/types/database';

const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Ожидает оплаты',
  PAYMENT_LOCKED: 'Оплачено (Escrow)',
  CHECKED_IN: 'Заселён',
  COMPLETED: 'Завершено',
  SETTLED: 'Выплачено',
  CANCELLED: 'Отменено',
  REFUNDED: 'Возвращено',
};

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'crypto' | 'fiat'>('crypto');
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    loadBooking();
  }, [params.id]);

  const loadBooking = async () => {
    const response = await fetch(`/api/bookings/${params.id}`);
    const data = await response.json();
    
    if (response.ok) {
      setBooking(data);
    } else {
      router.push('/bookings');
    }
    
    setLoading(false);
  };

  const handlePayment = async () => {
    setProcessingPayment(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Update booking status to PAYMENT_LOCKED
      const response = await fetch(`/api/bookings/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'PAYMENT_LOCKED' }),
      });

      if (response.ok) {
        alert('Оплата успешна! Деньги заблокированы в Escrow.');
        loadBooking();
      } else {
        const error = await response.json();
        alert(`Ошибка: ${error.error}`);
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Ошибка оплаты');
    } finally {
      setProcessingPayment(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Загрузка...</div>
      </div>
    );
  }

  if (!booking) {
    return null;
  }

  const canPay = booking.status === 'PENDING';
  const isPaid = booking.status === 'PAYMENT_LOCKED' || booking.status === 'CHECKED_IN';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 py-4">
          <Link href="/bookings" className="text-primary-600 hover:text-primary-700">
            ← К бронированиям
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-4">
            Бронирование #{booking.id.substring(0, 8)}
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Booking Details */}
          <div className="md:col-span-2 space-y-6">
            {/* Status */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Статус
              </h2>
              <div className="flex items-center gap-4">
                <span className={`px-4 py-2 rounded-full text-lg font-medium ${
                  booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                  booking.status === 'PAYMENT_LOCKED' ? 'bg-blue-100 text-blue-800' :
                  booking.status === 'CHECKED_IN' ? 'bg-purple-100 text-purple-800' :
                  booking.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                  booking.status === 'SETTLED' ? 'bg-gray-100 text-gray-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {STATUS_LABELS[booking.status]}
                </span>
              </div>
            </div>

            {/* Booking Info */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Информация о бронировании
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Объект:</span>
                  <span className="text-gray-900 dark:text-white">{booking.property_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Заезд:</span>
                  <span className="text-gray-900 dark:text-white">
                    {new Date(booking.check_in).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Выезд:</span>
                  <span className="text-gray-900 dark:text-white">
                    {new Date(booking.check_out).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Гостей:</span>
                  <span className="text-gray-900 dark:text-white">{booking.guest_count}</span>
                </div>
              </div>
            </div>

            {/* Escrow Info */}
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6">
              <h2 className="text-xl font-bold text-green-900 dark:text-green-100 mb-4">
                🔒 Escrow-защита
              </h2>
              <ul className="space-y-2 text-green-800 dark:text-green-200">
                <li>✓ Деньги заблокированы в защищённом хранилище</li>
                <li>✓ Хост получит оплату только после вашего выезда</li>
                <li>✓ Возврат возможен при отмене до заселения</li>
              </ul>
            </div>
          </div>

          {/* Payment Section */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Оплата
              </h2>

              <div className="text-3xl font-bold text-primary-600 mb-6">
                ${booking.total_price}
              </div>

              {canPay && (
                <>
                  <div className="space-y-3 mb-6">
                    <label className="flex items-center gap-3 p-3 border rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                      <input
                        type="radio"
                        name="payment"
                        value="crypto"
                        checked={paymentMethod === 'crypto'}
                        onChange={(e) => setPaymentMethod(e.target.value as 'crypto' | 'fiat')}
                        className="w-4 h-4"
                      />
                      <span>Cryptocurrency (ETH, DAI, A7A5)</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                      <input
                        type="radio"
                        name="payment"
                        value="fiat"
                        checked={paymentMethod === 'fiat'}
                        onChange={(e) => setPaymentMethod(e.target.value as 'crypto' | 'fiat')}
                        className="w-4 h-4"
                      />
                      <span>Bank Card / Wire Transfer</span>
                    </label>
                  </div>

                  <button
                    onClick={handlePayment}
                    disabled={processingPayment}
                    className="w-full bg-primary-600 text-white py-3 rounded-md hover:bg-primary-700 transition disabled:opacity-50"
                  >
                    {processingPayment ? 'Обработка...' : `Оплатить $${booking.total_price}`}
                  </button>
                </>
              )}

              {isPaid && (
                <div className="text-center py-4 text-green-600 dark:text-green-400">
                  ✓ Оплачено
                </div>
              )}

              {!canPay && !isPaid && (
                <div className="text-center py-4 text-gray-500">
                  Оплата недоступна
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
