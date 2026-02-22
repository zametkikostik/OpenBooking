'use client';

import Link from 'next/link';
import {useParams} from 'next/navigation';
import {motion} from 'framer-motion';
import {
  Newspaper, Download, Video, Image, Mail, Calendar, Users, TrendingUp,
  ArrowRight, FileText, Mic, Award, Globe, CheckCircle, ExternalLink, Search
} from 'lucide-react';

const newsArticles = [
  { slug: 'expansion', category: 'Анонс', title: 'OpenBooking запускается в 10 новых странах', date: '15 Февраля 2026', excerpt: 'Расширяем географию присутствия', image: '🌍' },
  { slug: 'aave', category: 'Партнёрство', title: 'Стратегическое партнёрство с Aave Protocol', date: '1 Февраля 2026', excerpt: 'Интеграция DeFi для защиты платежей', image: '🤝' },
  { slug: 'award', category: 'Награда', title: 'OpenBooking признан лучшим стартапом года', date: '20 Января 2026', excerpt: 'Победа на Web Summit 2026', image: '🏆' },
  { slug: 'ai-assistant', category: 'Продукт', title: 'Запуск AI-помощника для подбора жилья', date: '10 Января 2026', excerpt: 'Умный алгоритм за секунды', image: '🤖' },
  { slug: 'series-b', category: 'Финансы', title: 'OpenBooking привлекает $50M Series B', date: '5 Января 2026', excerpt: 'Инвестиции на развитие', image: '💰' },
  { slug: 'new-cto', category: 'Команда', title: 'Новый CTO в команде OpenBooking', date: '28 Декабря 2025', excerpt: 'Бывший инженер Google', image: '👨‍💼' },
];

const pressReleases = [
  { slug: 'bulgaria', title: 'OpenBooking объявляет о запуске в Болгарии', date: '15 Февраля 2026', summary: 'Первая страна Восточной Европы', tags: ['Болгария', 'Расширение'] },
  { slug: 'aave-partnership', title: 'Интеграция с Aave Protocol для DeFi защиты', date: '1 Февраля 2026', summary: 'Escrow средства приносят доход', tags: ['DeFi', 'Aave'] },
  { slug: 'milestone', title: 'OpenBooking достигает 1.2 миллионов пользователей', date: '15 Января 2026', summary: 'Стремительный рост платформы', tags: ['Милстоун', 'Рост'] },
];

export default function PressPage() {
  const params = useParams();
  const locale = (params.locale as string) || 'ru';

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/90 to-violet-900/80 z-10" />
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="https://videos.pexels.com/video-files/3129671/3129671-uhd_3840_2160_25fps.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center">
          <motion.div initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8}}>
            <div className="w-20 h-20 mx-auto mb-6 gradient-primary rounded-3xl flex items-center justify-center shadow-2xl">
              <Newspaper className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Пресс-центр</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Новости, пресс-релизы и медиа-материалы OpenBooking
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="#news" className="px-8 py-4 bg-white text-primary rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition">
                Новости
              </Link>
              <Link href="#releases" className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition">
                Пресс-релизы
              </Link>
              <Link href="#media-kit" className="px-8 py-4 bg-white/10 text-white rounded-xl font-semibold hover:bg-white/20 transition">
                Медиа-кит
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 -mt-20 relative z-30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard value="50K+" label="Публикаций" icon={Newspaper} />
            <StatCard value="10M+" label="Охват" icon={Users} />
            <StatCard value="500+" label="Статей/месяц" icon={TrendingUp} />
            <StatCard value="98%" label="Позитивных" icon={Award} />
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section id="news" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Последние новости</h2>
            <p className="text-lg text-gray-600">Будьте в курсе событий OpenBooking</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article, i) => (
              <ArticleCard key={article.slug} {...article} index={i} locale={locale} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-secondary text-gray-800 rounded-xl font-semibold hover:bg-gray-200 transition">
              Показать все новости
            </button>
          </div>
        </div>
      </section>

      {/* Press Releases */}
      <section id="releases" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Пресс-релизы</h2>
            <p className="text-lg text-gray-600">Официальные заявления компании</p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {pressReleases.map((release, i) => (
              <PressReleaseCard key={release.slug} {...release} index={i} locale={locale} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="#" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
              Все пресс-релизы <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Media Kit */}
      <section id="media-kit" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} className="text-center mb-16">
            <div className="w-20 h-20 mx-auto mb-6 gradient-primary rounded-3xl flex items-center justify-center">
              <Download className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Медиа-кит</h2>
            <p className="text-lg text-gray-600 mb-8">Ресурсы для прессы и блогеров</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <MediaKitCard icon={FileText} title="Логотипы" desc="PNG, SVG, EPS" size="15 MB" />
            <MediaKitCard icon={Image} title="Фотографии" desc="Команда, офисы" size="125 MB" />
            <MediaKitCard icon={Video} title="Видео" desc="Промо, интервью" size="2.5 GB" />
            <MediaKitCard icon={FileText} title="Факты" desc="Статистика, история" size="2 MB" />
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-4 gradient-primary text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition">
              Скачать весь медиа-кит (3.2 GB)
            </button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="w-20 h-20 mx-auto mb-6 gradient-accent rounded-3xl flex items-center justify-center shadow-2xl">
                <Mail className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Контакты для прессы</h2>
              <p className="text-lg text-gray-600">Свяжитесь с нашим PR отделом</p>
            </div>

            <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-3xl shadow-xl p-8 space-y-4">
              <ContactItem icon={Mail} label="Email для прессы" value="press@openbooking.com" href="mailto:press@openbooking.com" />
              <ContactItem icon={Mic} label="Интервью и запросы" value="media@openbooking.com" href="mailto:media@openbooking.com" />
              <ContactItem icon={Globe} label="Социальные сети" value="@OpenBooking" href="#" />
              <div className="pt-6 border-t">
                <p className="text-sm text-gray-600 mb-2">Для экстренных запросов 24/7:</p>
                <a href="tel:+359888123456" className="text-2xl font-bold text-primary hover:underline">+359 888 123 456</a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Подписка на пресс-релизы</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Получайте официальные заявления компании прямо на почту</p>
            <form className="max-w-md mx-auto flex gap-4">
              <input type="email" placeholder="your@email.com" className="flex-1 px-6 py-4 rounded-xl bg-white/90 border-0 focus:ring-2 focus:ring-white" />
              <button type="submit" className="px-8 py-4 bg-white text-primary rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition">
                Подписаться
              </button>
            </form>
            <p className="text-white/70 text-sm mt-4">
              <CheckCircle className="w-4 h-4 inline mr-1" />
              Никакого спама. Только официальные пресс-релизы.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2026 OpenBooking. Все права защищены.</p>
        </div>
      </footer>
    </main>
  );
}

function StatCard({ value, label, icon: Icon }: { value: string; label: string; icon: any }) {
  return (
    <motion.div whileHover={{scale: 1.05}} className="bg-white rounded-2xl p-6 shadow-lg text-center">
      <div className="w-12 h-12 mx-auto mb-3 gradient-primary rounded-xl flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-3xl font-bold mb-1">{value}</p>
      <p className="text-gray-600 text-sm">{label}</p>
    </motion.div>
  );
}

function ArticleCard({ slug, category, title, date, excerpt, image, index, locale }: {
  slug: string; category: string; title: string; date: string; excerpt: string; image: string; index: number; locale: string;
}) {
  return (
    <motion.div
      initial={{opacity: 0, y: 30}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true}}
      transition={{delay: index * 0.1}}
      whileHover={{y: -5}}
    >
      <Link href={`/${locale}/press/${slug}`} className="block group">
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
          <div className="aspect-[16/9] bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center text-6xl">
            {image}
          </div>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">{category}</span>
              <span className="text-sm text-gray-500 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {date}
              </span>
            </div>
            <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition">{title}</h3>
            <p className="text-gray-600 mb-4 line-clamp-2">{excerpt}</p>
            <span className="text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
              Читать далее <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function PressReleaseCard({ slug, title, date, summary, tags, index, locale }: {
  slug: string; title: string; date: string; summary: string; tags: string[]; index: number; locale: string;
}) {
  return (
    <motion.div
      initial={{opacity: 0, x: -20}}
      whileInView={{opacity: 1, x: 0}}
      viewport={{once: true}}
      transition={{delay: index * 0.1}}
    >
      <Link href={`/${locale}/press/${slug}`} className="block group">
        <div className="bg-gradient-to-r from-violet-50 to-fuchsia-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-5 h-5 text-primary" />
                <span className="text-sm text-gray-500">{date}</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition">{title}</h3>
              <p className="text-gray-600 mb-4">{summary}</p>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white text-gray-700 text-sm rounded-full">{tag}</span>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <button className="p-3 bg-white rounded-xl hover:bg-primary hover:text-white transition" title="Скачать PDF">
                <Download className="w-5 h-5" />
              </button>
              <button className="p-3 bg-white rounded-xl hover:bg-primary hover:text-white transition" title="Поделиться">
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function MediaKitCard({ icon: Icon, title, desc, size }: { icon: any; title: string; desc: string; size: string }) {
  return (
    <motion.div whileHover={{y: -5, scale: 1.02}} className="bg-white rounded-2xl p-6 text-center shadow-lg">
      <div className="w-16 h-16 mx-auto mb-4 gradient-primary rounded-2xl flex items-center justify-center">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-2">{desc}</p>
      <p className="text-sm text-gray-500 mb-4">{size}</p>
      <button className="px-6 py-2 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition">
        Скачать
      </button>
    </motion.div>
  );
}

function ContactItem({ icon: Icon, label, value, href }: { icon: any; label: string; value: string; href: string }) {
  return (
    <a href={href} className="flex items-center gap-4 p-4 rounded-xl hover:bg-white transition">
      <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-lg font-semibold text-gray-800">{value}</p>
      </div>
      <ArrowRight className="w-5 h-5 text-gray-400" />
    </a>
  );
}
