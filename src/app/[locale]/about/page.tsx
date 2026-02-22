'use client';

import Link from 'next/link';
import {motion} from 'framer-motion';
import {
  Building2, Users, Globe, Shield, Zap, Star, Target, Award,
  Heart, Rocket, TrendingUp, CheckCircle, ArrowRight, MapPin
} from 'lucide-react';

export default function AboutPage({params}: {params: {locale: string}}) {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-violet-900/90 to-fuchsia-900/80 z-10" />
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="https://videos.pexels.com/video-files/5471186/5471186-uhd_3840_2160_24fps.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center">
          <motion.div
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8}}
          >
            <div className="w-20 h-20 mx-auto mb-6 gradient-primary rounded-3xl flex items-center justify-center shadow-2xl">
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">О компании OpenBooking</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Революционная платформа бронирования жилья с Escrow-защитой и AI технологиями
            </p>
            <div className="flex gap-4 justify-center">
              <Link href={`/${params.locale}/properties`} className="px-8 py-4 bg-white text-primary rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition">
                Найти жильё
              </Link>
              <Link href={`/${params.locale}/auth/signup`} className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition">
                Стать хостом
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{opacity: 0, x: -30}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true}}
              className="space-y-6"
            >
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">Наша миссия</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Мы создаём будущее путешествий — децентрализованную платформу, где гости и хозяева 
                взаимодействуют напрямую, без посредников и завышенных комиссий.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Наша технология Escrow защищает платежи, а искусственный интеллект помогает найти 
                идеальное жильё за считанные секунды.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-6">
                <MissionItem icon={Shield} title="Безопасно" desc="Escrow защита" />
                <MissionItem icon={Zap} title="Быстро" desc="Мгновенное бронирование" />
                <MissionItem icon={Star} title="Качественно" desc="Премиум жильё" />
                <MissionItem icon={Globe} title="Глобально" desc="190+ стран" />
              </div>
            </motion.div>
            <motion.div
              initial={{opacity: 0, x: 30}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true}}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center text-9xl">
                  🏢
                </div>
              </div>
              <motion.div
                animate={{y: [0, -20, 0]}}
                transition={{duration: 4, repeat: Infinity}}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 gradient-primary rounded-xl flex items-center justify-center">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">1.2M+</p>
                    <p className="text-gray-600">Довольных гостей</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Наши ценности</h2>
            <p className="text-lg text-gray-600">То, во что мы верим и что воплощаем в жизнь</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard
              icon={Heart}
              title="Забота о клиентах"
              desc="Каждый гость и хозяин важен для нас. Мы создаём опыт, который превосходит ожидания."
              color="from-rose-500 to-pink-500"
            />
            <ValueCard
              icon={Shield}
              title="Безопасность"
              desc="Escrow защита платежей и проверка всех объектов гарантируют спокойствие."
              color="from-blue-500 to-cyan-500"
            />
            <ValueCard
              icon={Rocket}
              title="Инновации"
              desc="Используем AI и блокчейн для создания лучшего пользовательского опыта."
              color="from-violet-500 to-purple-500"
            />
            <ValueCard
              icon={Award}
              title="Качество"
              desc="Только проверенные объекты премиум класса с высоким рейтингом."
              color="from-amber-500 to-orange-500"
            />
            <ValueCard
              icon={Globe}
              title="Доступность"
              desc="Путешествия должны быть доступны каждому. Низкие комиссии — наш приоритет."
              color="from-green-500 to-emerald-500"
            />
            <ValueCard
              icon={Users}
              title="Сообщество"
              desc="Объединяем людей со всего мира для обмена опытом и культурой."
              color="from-indigo-500 to-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 gradient-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard value="50K+" label="Объектов" icon={Building2} />
            <StatCard value="1.2M" label="Гостей" icon={Users} />
            <StatCard value="190+" label="Стран" icon={Globe} />
            <StatCard value="4.9" label="Рейтинг" icon={Star} />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Наша команда</h2>
            <p className="text-lg text-gray-600">Люди, которые делают ваши путешествия лучше</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            <TeamMember name="Александр Петров" role="CEO & Founder" emoji="👨‍💼" />
            <TeamMember name="Мария Иванова" role="CTO" emoji="👩‍💻" />
            <TeamMember name="Дмитрий Сидоров" role="Head of Product" emoji="🧑‍💼" />
            <TeamMember name="Анна Козлова" role="Head of Design" emoji="👩‍🎨" />
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Офисы по всему миру</h2>
            <p className="text-lg text-gray-600">Мы работаем глобально, чтобы быть ближе к вам</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <OfficeCard city="София" country="Болгария" emoji="🇧🇬" address="бул. Витоша 100" />
            <OfficeCard city="Дубай" country="ОАЭ" emoji="🇦🇪" address="Dubai Marina, Tower 1" />
            <OfficeCard city="Лиссабон" country="Португалия" emoji="🇵🇹" address="Av. da Liberdade 50" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-violet-600 to-fuchsia-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Готовы начать путешествие?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Присоединяйтесь к миллионам довольных гостей и находите идеальное жильё по всему миру
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href={`/${params.locale}/properties`} className="px-8 py-4 bg-white text-primary rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition">
                Найти жильё
              </Link>
              <Link href={`/${params.locale}/auth/signup`} className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition">
                Зарегистрироваться
              </Link>
              <Link href={`/${params.locale}/contact`} className="px-8 py-4 bg-white/10 text-white rounded-xl font-semibold hover:bg-white/20 transition flex items-center gap-2">
                Связаться <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2026 OpenBooking. Все права защищены.</p>
        </div>
      </footer>
    </main>
  );
}

function MissionItem({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-gray-600">{desc}</p>
      </div>
    </div>
  );
}

function ValueCard({ icon: Icon, title, desc, color }: { icon: any; title: string; desc: string; color: string }) {
  return (
    <motion.div
      whileHover={{y: -10, scale: 1.02}}
      className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition"
    >
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center mb-6`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function StatCard({ value, label, icon: Icon }: { value: string; label: string; icon: any }) {
  return (
    <motion.div
      whileHover={{scale: 1.05}}
      className="text-center"
    >
      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/20 flex items-center justify-center">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <p className="text-5xl font-bold text-white mb-2">{value}</p>
      <p className="text-white/70">{label}</p>
    </motion.div>
  );
}

function TeamMember({ name, role, emoji }: { name: string; role: string; emoji: string }) {
  return (
    <motion.div
      whileHover={{y: -5}}
      className="text-center"
    >
      <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center text-6xl">
        {emoji}
      </div>
      <h4 className="text-lg font-bold mb-1">{name}</h4>
      <p className="text-gray-600">{role}</p>
    </motion.div>
  );
}

function OfficeCard({ city, country, emoji, address }: { city: string; country: string; emoji: string; address: string }) {
  return (
    <motion.div
      whileHover={{y: -5, scale: 1.02}}
      className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition"
    >
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="text-2xl font-bold mb-2">{city}</h3>
      <p className="text-gray-600 mb-4">{country}</p>
      <div className="flex items-start gap-3 text-gray-500">
        <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <p className="text-sm">{address}</p>
      </div>
    </motion.div>
  );
}
