'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Property } from '@/types/database';
import Link from 'next/link';

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: '',
    country: '',
    minPrice: '',
    maxPrice: '',
  });

  useEffect(() => {
    loadProperties();
  }, [filters]);

  const loadProperties = async () => {
    setLoading(true);
    
    const params = new URLSearchParams();
    if (filters.city) params.set('city', filters.city);
    if (filters.country) params.set('country', filters.country);
    if (filters.minPrice) params.set('min_price', filters.minPrice);
    if (filters.maxPrice) params.set('max_price', filters.maxPrice);

    const response = await fetch(`/api/properties?${params}`);
    const data = await response.json();
    
    if (response.ok) {
      setProperties(data);
    }
    
    setLoading(false);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="text-primary-600 hover:text-primary-700">
            ← На главную
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-4">
            Поиск жилья
          </h1>
        </div>
      </header>

      {/* Filters */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="grid md:grid-cols-4 gap-4">
            <input
              type="text"
              name="city"
              placeholder="Город"
              value={filters.city}
              onChange={handleFilterChange}
              className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <input
              type="text"
              name="country"
              placeholder="Страна"
              value={filters.country}
              onChange={handleFilterChange}
              className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <input
              type="number"
              name="minPrice"
              placeholder="Мин. цена"
              value={filters.minPrice}
              onChange={handleFilterChange}
              className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <input
              type="number"
              name="maxPrice"
              placeholder="Макс. цена"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="container mx-auto px-4 pb-8">
        {loading ? (
          <div className="text-center py-12 text-gray-500">Загрузка...</div>
        ) : properties.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Нет доступных объектов
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
      <div className="h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
        <span className="text-4xl">🏠</span>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {property.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
          {property.city}, {property.country}
        </p>
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4">
          {property.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary-600">
            ${property.price_per_night}
          </span>
          <span className="text-sm text-gray-500">/ ночь</span>
        </div>
        <Link
          href={`/properties/${property.id}`}
          className="mt-4 block w-full bg-primary-600 text-white text-center py-2 rounded-md hover:bg-primary-700 transition"
        >
          Забронировать
        </Link>
      </div>
    </div>
  );
}
