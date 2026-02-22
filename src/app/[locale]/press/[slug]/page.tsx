'use client';

import Link from 'next/link';
import {useParams} from 'next/navigation';
import {motion} from 'framer-motion';
import {Calendar, Clock, ArrowLeft, Share2, Download, Mail} from 'lucide-react';

const articles: Record<string, {
  category: string;
  title: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  content: string;
}> = {
  // News articles
  'expansion': {
    category: 'Анонс',
    title: 'OpenBooking запускается в 10 новых странах',
    date: '15 Февраля 2026',
    author: 'Пресс-служба OpenBooking',
    readTime: '5 мин',
    image: '🌍',
    content: `
      <p class="text-lg leading-relaxed mb-6">Компания OpenBooking сегодня объявила о запуске платформы в 10 новых странах Восточной Европы и Азии. Это расширение знаменует важный этап в развитии компании и делает премиальное жильё доступным для миллионов новых пользователей.</p>
      
      <h3 class="text-2xl font-bold mb-4">Новые рынки</h3>
      <p class="text-lg leading-relaxed mb-6">Среди новых стран присутствия: Болгария, Румыния, Венгрия, Польша, Чехия, Словакия, Хорватия, Словения, Вьетнам и Таиланд. Каждая страна получила локализованную версию платформы с поддержкой местного языка и валюты.</p>
      
      <h3 class="text-2xl font-bold mb-4">Преимущества для пользователей</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-lg">
        <li>Более 5,000 новых объектов недвижимости</li>
        <li>Поддержка местных платежных методов</li>
        <li>Локальная поддержка клиентов 24/7</li>
        <li>Специальные предложения для первых пользователей</li>
      </ul>
      
      <h3 class="text-2xl font-bold mb-4">Цитата CEO</h3>
      <blockquote class="border-l-4 border-primary pl-6 italic text-lg mb-6">
        "Это расширение — результат упорной работы нашей команды и доверия инвесторов. Мы создаём будущее путешествий, где каждый может найти идеальное жильё в любой точке мира."
      </blockquote>
      
      <p class="text-lg leading-relaxed mb-6">К концу 2026 года OpenBooking планирует запуститься ещё в 15 странах, достигнув общего присутствия в 50+ странах по всему миру.</p>
    `
  },
  'aave': {
    category: 'Партнёрство',
    title: 'Стратегическое партнёрство с Aave Protocol',
    date: '1 Февраля 2026',
    author: 'Пресс-служба OpenBooking',
    readTime: '4 мин',
    image: '🤝',
    content: `
      <p class="text-lg leading-relaxed mb-6">OpenBooking объявляет о стратегическом партнёрстве с Aave Protocol — ведущим протоколом децентрализованных финансов (DeFi). Это партнёрство революционизирует защиту платежей в индустрии путешествий.</p>
      
      <h3 class="text-2xl font-bold mb-4">Что такое Escrow + DeFi?</h3>
      <p class="text-lg leading-relaxed mb-6">Традиционные Escrow-счета просто хранят деньги. OpenBooking + Aave заставляют эти деньги работать, принося доход до 8% годовых.</p>
      
      <h3 class="text-2xl font-bold mb-4">Преимущества</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-lg">
        <li>Платежи защищены до заселения</li>
        <li>Средства приносят доход через Aave</li>
        <li>Поддержка DAI, USDC, USDT</li>
        <li>Прозрачность блокчейна</li>
      </ul>
    `
  },
  'award': {
    category: 'Награда',
    title: 'OpenBooking признан лучшим стартапом года',
    date: '20 Января 2026',
    author: 'Пресс-служба OpenBooking',
    readTime: '3 мин',
    image: '🏆',
    content: `
      <p class="text-lg leading-relaxed mb-6">На церемонии Web Summit 2026 в Лиссабоне OpenBooking получил престижную награду "Лучший Travel Tech стартап года". Конкурс включал более 500 участников из 50 стран.</p>
      
      <h3 class="text-2xl font-bold mb-4">Критерии победы</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-lg">
        <li>Инновационность технологии</li>
        <li>Темпы роста (1.2M пользователей за год)</li>
        <li>Уникальная бизнес-модель</li>
        <li>Влияние на индустрию</li>
      </ul>
      
      <h3 class="text-2xl font-bold mb-4">Награда включает</h3>
      <p class="text-lg leading-relaxed mb-6">💰 €100,000 гранта на развитие + менторство от ведущих инвесторов Кремниевой долины + выставочное место на Web Summit 2027.</p>
    `
  },
  'ai-assistant': {
    category: 'Продукт',
    title: 'Запуск AI-помощника для подбора жилья',
    date: '10 Января 2026',
    author: 'Пресс-служба OpenBooking',
    readTime: '4 мин',
    image: '🤖',
    content: `
      <p class="text-lg leading-relaxed mb-6">OpenBooking запускает революционного AI-помощника, который подбирает идеальное жильё за считанные секунды на основе предпочтений пользователя.</p>
      
      <h3 class="text-2xl font-bold mb-4">Возможности AI</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-lg">
        <li>Анализ предпочтений и истории бронирований</li>
        <li>Умные рекомендации на основе поведения</li>
        <li>Подбор по бюджету, локации, удобствам</li>
        <li>Прогнозирование лучших цен</li>
      </ul>
    `
  },
  'series-b': {
    category: 'Финансы',
    title: 'OpenBooking привлекает $50M Series B',
    date: '5 Января 2026',
    author: 'Пресс-служба OpenBooking',
    readTime: '5 мин',
    image: '💰',
    content: `
      <p class="text-lg leading-relaxed mb-6">OpenBooking закрыл раунд финансирования Series B на сумму $50 миллионов. Инвестиции возглавил фонд Andreessen Horowitz (a16z).</p>
      
      <h3 class="text-2xl font-bold mb-4">На что пойдут средства</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-lg">
        <li>Расширение в новые страны (15+ рынков)</li>
        <li>Развитие AI технологий</li>
        <li>Улучшение платформы и мобильного приложения</li>
        <li>Маркетинг и привлечение пользователей</li>
      </ul>
    `
  },
  'new-cto': {
    category: 'Команда',
    title: 'Новый CTO в команде OpenBooking',
    date: '28 Декабря 2025',
    author: 'Пресс-служба OpenBooking',
    readTime: '3 мин',
    image: '👨‍💼',
    content: `
      <p class="text-lg leading-relaxed mb-6">К команде OpenBooking присоединился Алексей Петров в качестве Chief Technology Officer. Ранее он возглавлял инженерную команду в Google Cloud.</p>
      
      <h3 class="text-2xl font-bold mb-4">Опыт нового CTO</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-lg">
        <li>15 лет в технологической индустрии</li>
        <li>Бывший VP Engineering в Google</li>
        <li>Эксперт в облачных технологиях и AI</li>
        <li>Основатель двух успешных стартапов</li>
      </ul>
    `
  },
  // Press releases
  'bulgaria': {
    category: 'Пресс-релиз',
    title: 'OpenBooking объявляет о запуске в Болгарии',
    date: '15 Февраля 2026',
    author: 'Пресс-служба OpenBooking',
    readTime: '4 мин',
    image: '🇧🇬',
    content: `
      <p class="text-lg leading-relaxed mb-6">OpenBooking официально запускается в Болгарии — первой стране Восточной Европы в нашем глобальном расширении.</p>
      
      <h3 class="text-2xl font-bold mb-4">Статистика по Болгарии</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-lg">
        <li>500+ объектов недвижимости</li>
        <li>София, Пловдив, Варна, Бургас</li>
        <li>Поддержка болгарского лева (BGN)</li>
        <li>Локальная поддержка 24/7</li>
      </ul>
    `
  },
  'aave-partnership': {
    category: 'Пресс-релиз',
    title: 'Интеграция с Aave Protocol для DeFi защиты платежей',
    date: '1 Февраля 2026',
    author: 'Пресс-служба OpenBooking',
    readTime: '5 мин',
    image: '🤝',
    content: `
      <p class="text-lg leading-relaxed mb-6">OpenBooking интегрируется с Aave Protocol для предоставления DeFi-защищённых платежей с доходностью до 8% годовых.</p>
      
      <h3 class="text-2xl font-bold mb-4">Как это работает</h3>
      <p class="text-lg leading-relaxed mb-6">Средства Escrow инвестируются в Aave lending pools, принося доход как платформе, так и пользователям через сниженные комиссии.</p>
    `
  },
  'milestone': {
    category: 'Пресс-релиз',
    title: 'OpenBooking достигает 1.2 миллионов пользователей',
    date: '15 Января 2026',
    author: 'Пресс-служба OpenBooking',
    readTime: '3 мин',
    image: '🎉',
    content: `
      <p class="text-lg leading-relaxed mb-6">OpenBooking преодолел важную веху — 1.2 миллиона зарегистрированных пользователей всего через 12 месяцев после запуска.</p>
      
      <h3 class="text-2xl font-bold mb-4">Ключевые метрики</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-lg">
        <li>1.2M зарегистрированных пользователей</li>
        <li>50K+ объектов недвижимости</li>
        <li>$100M+ объём бронирований</li>
        <li>4.9/5 средний рейтинг платформы</li>
      </ul>
    `
  }
};

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const article = articles[slug];
  const locale = (params.locale as string) || 'ru';

  if (!article) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">404</h1>
          <p className="text-xl text-gray-600 mb-8">Статья не найдена</p>
          <Link href={`/${locale}/press`} className="px-6 py-3 gradient-primary text-white rounded-xl font-medium">
            ← К пресс-центру
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Link href={`/${locale}/press`} className="inline-flex items-center gap-2 text-primary hover:underline">
            <ArrowLeft className="w-5 h-5" /> Назад к пресс-центру
          </Link>
        </div>
      </header>

      {/* Article */}
      <article className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Category & Date */}
          <div className="flex items-center gap-4 mb-6">
            <span className="px-4 py-1 bg-primary/10 text-primary font-medium rounded-full">{article.category}</span>
            <span className="flex items-center gap-2 text-gray-500">
              <Calendar className="w-4 h-4" /> {article.date}
            </span>
            <span className="flex items-center gap-2 text-gray-500">
              <Clock className="w-4 h-4" /> {article.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{article.title}</h1>

          {/* Author */}
          <div className="flex items-center gap-3 mb-8 pb-8 border-b">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center text-2xl">👤</div>
            <div>
              <p className="font-semibold">{article.author}</p>
              <p className="text-sm text-gray-500">Пресс-служба OpenBooking</p>
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-[16/9] bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-3xl flex items-center justify-center text-9xl mb-12">
            {article.image}
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{__html: article.content}} />

          {/* Share */}
          <div className="mt-12 pt-8 border-t">
            <h3 className="text-lg font-semibold mb-4">Поделиться</h3>
            <div className="flex gap-4 flex-wrap">
              <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
                <Share2 className="w-5 h-5" /> Facebook
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-sky-500 text-white rounded-xl hover:bg-sky-600 transition">
                <Share2 className="w-5 h-5" /> Twitter
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition">
                <Share2 className="w-5 h-5" /> WhatsApp
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition">
                <Mail className="w-5 h-5" /> Email
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition">
                <Download className="w-5 h-5" /> Скачать PDF
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Другие новости</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(articles).filter(([key]) => key !== slug).slice(0, 3).map(([key, art]) => (
              <Link key={key} href={`/${locale}/press/${key}`} className="group">
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                  <div className="aspect-[16/9] bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center text-5xl">
                    {art.image}
                  </div>
                  <div className="p-6">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">{art.category}</span>
                    <h3 className="text-lg font-bold mt-3 mb-2 group-hover:text-primary transition line-clamp-2">{art.title}</h3>
                    <p className="text-gray-500 text-sm">{art.date}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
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
