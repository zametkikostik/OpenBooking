'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import type { Property } from '@/types/database';

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    loadProperty();
  }, [params.id]);

  const loadProperty = async () => {
    const response = await fetch(`/api/properties/${params.id}`);
    const data = await response.json();
    
    if (response.ok) {
      setProperty(data);
    } else {
      router.push('/properties');
    }
    
    setLoading(false);
  };

  const handleBook = async () => {
    if (!checkIn || !checkOut) {
      alert('Выберите даты заезда и выезда');
      return;
    }

    setBookingLoading(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          property_id: params.id as string,
          check_in: checkIn,
          check_out: checkOut,
          guest_count: guests,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Бронь создана! Переходим к оплате...');
        router.push(`/bookings/${data.id}`);
      } else {
        alert(`Ошибка: ${data.error}`);
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Ошибка создания брони');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Загрузка...</div>
      </div>
    );
  }

  if (!property) {
    return null;
  }

  const nights = checkIn && checkOut
    ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  const totalPrice = nights * property.price_per_night;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 py-4">
          <Link href="/properties" className="text-primary-600 hover:text-primary-700">
            ← Назад к поиску
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Property Details */}
          <div className="md:col-span-2 space-y-6">
            {/* Images */}
            <div className="bg-gray-200 dark:bg-gray-700 rounded-lg h-64 flex items-center justify-center">
              <span className="text-6xl">🏠</span>
            </div>

            {/* Info */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {property.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                📍 {property.city}, {property.country}
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            {property.amenities && property.amenities.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Удобства
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {property.amenities.map((amenity: string, i: number) => (
                    <div key={i} className="flex items-center gap-2">
                      <span>✓</span>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Booking Form */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 sticky top-4">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="text-3xl font-bold text-primary-600">
                    ${property.price_per_night}
                  </span>
                  <span className="text-gray-500"> / ночь</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Заезд
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Выезд
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Гости
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                {nights > 0 && (
                  <div className="border-t dark:border-gray-600 pt-4 space-y-2">
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>${property.price_per_night} x {nights} ночей</span>
                      <span>${totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Комиссия (10%)</span>
                      <span>${(totalPrice * 0.1).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-white pt-2 border-t dark:border-gray-600">
                      <span>Итого</span>
                      <span>${(totalPrice * 1.1).toFixed(2)}</span>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleBook}
                  disabled={bookingLoading || nights <= 0}
                  className="w-full bg-primary-600 text-white py-3 rounded-md hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {bookingLoading ? 'Обработка...' : nights > 0 ? 'Забронировать' : 'Выберите даты'}
                </button>
              </div>

              {/* Escrow Info */}
              <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-md">
                <p className="text-sm text-green-700 dark:text-green-400">
                  🔒 Оплата защищена Escrow. Деньги будут переведены хозяину после вашего выезда.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
