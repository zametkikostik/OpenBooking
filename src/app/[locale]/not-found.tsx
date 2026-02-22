'use client';

import Link from 'next/link';
import {motion} from 'framer-motion';
import {Home, Search, ArrowLeft, Globe, Shield, Zap} from 'lucide-react';

export default function NotFoundPage({params}: {params: {locale: string}}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-100 via-fuchsia-50 to-pink-100 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{duration: 20, repeat: Infinity}}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-b from-purple-200/30 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{duration: 25, repeat: Infinity}}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-t from-pink-200/30 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6}}
          className="text-center"
        >
          {/* Animated 404 */}
          <motion.div
            initial={{scale: 0.5, opacity: 0}}
            animate={{scale: 1, opacity: 1}}
            transition={{duration: 0.8, delay: 0.2}}
            className="mb-8"
          >
            <h1 className="text-[12rem] md:text-[16rem] font-bold leading-none">
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent drop-shadow-2xl">404</span>
            </h1>
          </motion.div>

          {/* Icon */}
          <motion.div
            initial={{opacity: 0, scale: 0}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.5, delay: 0.4}}
            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-3xl flex items-center justify-center shadow-2xl"
          >
            <Globe className="w-12 h-12 text-white" />
          </motion.div>

          {/* Message */}
          <motion.h2
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.5}}
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
          >
            Страница не найдена
          </motion.h2>

          <motion.p
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.6}}
            className="text-lg text-gray-600 mb-8 max-w-md mx-auto"
          >
            К сожалению, страница которую вы ищете, не существует или была перемещена.
          </motion.p>

          {/* Possible Reasons */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.7}}
            className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 mb-8 max-w-lg mx-auto shadow-lg"
          >
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center justify-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              Возможные причины:
            </h3>
            <ul className="text-left text-gray-600 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>Неправильно введён URL или языковой код</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>Страница была удалена или перемещена</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>Страница находится в разработке</span>
              </li>
            </ul>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.8}}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            <Link
              href={`/${params.locale === 'not-found' ? 'ru' : params.locale}`}
              className="group flex items-center gap-2 px-6 py-3 gradient-primary text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all"
            >
              <Home className="w-5 h-5 group-hover:scale-110 transition" />
              На главную
            </Link>
            <Link
              href={`/${params.locale === 'not-found' ? 'ru' : params.locale}/properties`}
              className="group flex items-center gap-2 px-6 py-3 bg-white text-gray-800 rounded-xl font-medium hover:bg-gray-50 hover:shadow-lg transition-all border border-gray-200"
            >
              <Search className="w-5 h-5 group-hover:scale-110 transition" />
              Найти жильё
            </Link>
            <button
              onClick={() => window.history.back()}
              className="group flex items-center gap-2 px-6 py-3 bg-white text-gray-800 rounded-xl font-medium hover:bg-gray-50 hover:shadow-lg transition-all border border-gray-200"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition" />
              Назад
            </button>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.9}}
            className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto"
          >
            <FeatureCard
              icon={Globe}
              title="9 языков"
              desc="Выберите удобный язык"
              color="from-blue-500 to-cyan-500"
            />
            <FeatureCard
              icon={Shield}
              title="Escrow защита"
              desc="Безопасные платежи"
              color="from-green-500 to-emerald-500"
            />
            <FeatureCard
              icon={Zap}
              title="Мгновенно"
              desc="Быстрое бронирование"
              color="from-amber-500 to-orange-500"
            />
          </motion.div>

          {/* Supported Locales */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 1}}
            className="mt-12 pt-8 border-t border-gray-200"
          >
            <p className="text-sm text-gray-500 mb-4">Доступные языки:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['ru', 'en', 'bg', 'ua', 'de', 'fr', 'es', 'pl', 'tr'].map((locale) => (
                <Link
                  key={locale}
                  href={`/${locale}`}
                  className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-gray-700 hover:bg-primary hover:text-white transition-all border border-gray-200"
                >
                  {locale.toUpperCase()}
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}

function FeatureCard({ icon: Icon, title, desc, color }: { icon: any; title: string; desc: string; color: string }) {
  return (
    <motion.div
      whileHover={{y: -5, scale: 1.02}}
      className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 text-center shadow-lg"
    >
      <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h4 className="font-semibold text-gray-800 mb-1">{title}</h4>
      <p className="text-xs text-gray-600">{desc}</p>
    </motion.div>
  );
}
