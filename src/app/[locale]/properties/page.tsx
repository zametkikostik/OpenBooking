'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useState, useEffect} from 'react';
import {motion} from 'framer-motion';
import {Home, Building, TreePine, Waves, Mountain, MapPin, Calendar, Users, Search, Star, Heart} from 'lucide-react';

const categories = [
  {icon: Home, label: 'Апартаменты'},
  {icon: Building, label: 'Отели'},
  {icon: TreePine, label: 'Домики'},
  {icon: Waves, label: 'У моря'},
  {icon: Mountain, label: 'В горах'},
];

const properties = [
  {id: 1, title: 'Luxury Villa', location: 'Bali', price: 450, rating: 4.97, image: '🏡'},
  {id: 2, title: 'Modern Loft', location: 'Paris', price: 320, rating: 4.95, image: '🏢'},
  {id: 3, title: 'Beach House', location: 'Maldives', price: 890, rating: 4.99, image: '🏖️'},
  {id: 4, title: 'Mountain Chalet', location: 'Alps', price: 560, rating: 4.96, image: '🏔️'},
  {id: 5, title: 'City Apartment', location: 'Sofia', price: 85, rating: 4.89, image: '🏠'},
  {id: 6, title: 'Lake House', location: 'Geneva', price: 420, rating: 4.94, image: '🏡'},
];

export default function PropertiesPage({params}: {params: {locale: string}}) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('Все');

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="glass border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href={`/${params.locale}`} className="flex items-center gap-2">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <span className="text-2xl font-bold text-gradient">OpenBooking</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href={`/${params.locale}`} className="text-foreground/80 hover:text-foreground transition">Главная</Link>
            <Link href={`/${params.locale}/properties`} className="text-primary font-medium">Жильё</Link>
            <Link href={`/${params.locale}/dashboard`} className="text-foreground/80 hover:text-foreground transition">Кабинет</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href={`/${params.locale}/auth/login`} className="px-4 py-2 rounded-full hover:bg-secondary transition">Войти</Link>
            <Link href={`/${params.locale}/auth/signup`} className="px-4 py-2 gradient-primary text-white rounded-full">Регистрация</Link>
          </div>
        </div>
      </header>

      {/* Search */}
      <section className="bg-gradient-to-r from-violet-600 to-fuchsia-600 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Найдите идеальное жильё</h1>
          <div className="glass-card p-4 max-w-4xl">
            <div className="grid md:grid-cols-4 gap-3">
              <div className="md:col-span-2 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="text" placeholder="Куда?" className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border-0" />
              </div>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="date" className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border-0" />
              </div>
              <motion.button whileHover={{scale: 1.02}} whileTap={{scale: 0.98}} className="gradient-primary text-white rounded-xl font-semibold flex items-center justify-center gap-2">
                <Search className="w-5 h-5" /> Найти
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto scrollbar-thin">
            <button onClick={() => setSelectedCategory('Все')} className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap ${selectedCategory === 'Все' ? 'gradient-primary text-white' : 'bg-white hover:bg-secondary'}`}>Все</button>
            {categories.map((cat) => (
              <button key={cat.label} onClick={() => setSelectedCategory(cat.label)} className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap ${selectedCategory === cat.label ? 'gradient-primary text-white' : 'bg-white hover:bg-secondary'}`}>
                <cat.icon className="w-4 h-4" /> {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property, i) => (
              <motion.div key={property.id} initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: i * 0.1}} className="glass-card overflow-hidden group">
                <div className="relative aspect-[4/3] bg-secondary flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-500">
                  {property.image}
                  <button className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:scale-110 transition"><Heart className="w-5 h-5 text-gray-600" /></button>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-1">{property.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3 flex items-center gap-1"><MapPin className="w-4 h-4" /> {property.location}</p>
                  <div className="flex justify-between items-center">
                    <div><span className="text-2xl font-bold text-primary">${property.price}</span><span className="text-sm text-muted-foreground"> / ночь</span></div>
                    <div className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /><span className="font-semibold">{property.rating}</span></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>© 2026 OpenBooking. Все права защищены.</p>
        </div>
      </footer>
    </main>
  );
}
