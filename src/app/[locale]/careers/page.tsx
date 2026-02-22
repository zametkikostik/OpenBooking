'use client';

import Link from 'next/link';
import {motion} from 'framer-motion';
import {
  Briefcase, Users, Heart, TrendingUp, Star, Zap, Globe, CheckCircle,
  ArrowRight, MapPin, DollarSign, Clock, Award, Coffee, Laptop
} from 'lucide-react';

export default function CareersPage({params}: {params: {locale: string}}) {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-900/90 to-violet-900/80 z-10" />
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="https://videos.pexels.com/video-files/3195394/3195394-uhd_3840_2160_25fps.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center">
          <motion.div
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8}}
          >
            <div className="w-20 h-20 mx-auto mb-6 gradient-accent rounded-3xl flex items-center justify-center shadow-2xl">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Работа в OpenBooking</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Присоединяйтесь к команде, которая меняет будущее путешествий
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="#vacancies" className="px-8 py-4 bg-white text-primary rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition">
                Смотреть вакансии
              </Link>
              <Link href={`/${params.locale}/about`} className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition">
                О компании
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Почему OpenBooking?</h2>
            <p className="text-lg text-gray-600">Мы заботимся о нашей команде так же, как о наших клиентах</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <BenefitCard
              icon={Heart}
              title="Здоровье и благополучие"
              desc="Полная медицинская страховка, включая стоматологию и ментальное здоровье"
              color="from-rose-500 to-pink-500"
            />
            <BenefitCard
              icon={DollarSign}
              title="Конкурентная зарплата"
              desc="Рыночная зарплата + опционы для всех сотрудников"
              color="from-green-500 to-emerald-500"
            />
            <BenefitCard
              icon={Clock}
              title="Гибкий график"
              desc="Работайте когда хотите. Главное — результат"
              color="from-blue-500 to-cyan-500"
            />
            <BenefitCard
              icon={Laptop}
              title="Remote-first"
              desc="Работайте из любой точки мира. Офисы в Софии, Дубае, Лиссабоне"
              color="from-violet-500 to-purple-500"
            />
            <BenefitCard
              icon={Award}
              title="Развитие"
              desc="Бюджет на обучение, конференции и курсы"
              color="from-amber-500 to-orange-500"
            />
            <BenefitCard
              icon={Coffee}
              title="Отдых"
              desc="30 дней отпуска + неограниченные больничные"
              color="from-indigo-500 to-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 gradient-accent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard value="50+" label="Сотрудников" icon={Users} />
            <StatCard value="15" label="Стран" icon={Globe} />
            <StatCard value="∞" label="Возможностей" icon={TrendingUp} />
            <StatCard value="4.9" label="Рейтинг команды" icon={Star} />
          </div>
        </div>
      </section>

      {/* Vacancies */}
      <section id="vacancies" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Открытые вакансии</h2>
            <p className="text-lg text-gray-600">Найдите свою роль в нашей команде</p>
          </motion.div>

          <div className="space-y-4">
            <VacancyCard
              department="Engineering"
              title="Senior Frontend Developer"
              location="Remote / Sofia"
              type="Full-time"
              salary="$80K - $120K"
              tags={['React', 'TypeScript', 'Next.js']}
            />
            <VacancyCard
              department="Engineering"
              title="Senior Backend Developer"
              location="Remote / Dubai"
              type="Full-time"
              salary="$90K - $130K"
              tags={['Node.js', 'PostgreSQL', 'Supabase']}
            />
            <VacancyCard
              department="Product"
              title="Product Designer"
              location="Remote / Lisbon"
              type="Full-time"
              salary="$70K - $100K"
              tags={['Figma', 'UI/UX', 'Motion']}
            />
            <VacancyCard
              department="Marketing"
              title="Growth Marketing Manager"
              location="Remote"
              type="Full-time"
              salary="$60K - $90K"
              tags={['SEO', 'Analytics', 'Content']}
            />
            <VacancyCard
              department="Customer Success"
              title="Customer Support Specialist"
              location="Remote / Sofia"
              type="Full-time"
              salary="$40K - $60K"
              tags={['Support', 'Communication', 'Multilingual']}
            />
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Не нашли подходящую вакансию?</p>
            <Link href="#apply" className="inline-flex items-center gap-2 px-8 py-4 gradient-primary text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition">
              Отправить резюме <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Team Photos */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Наша команда</h2>
            <p className="text-lg text-gray-600">Люди, которые делают OpenBooking возможным</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <motion.div
                key={i}
                initial={{opacity: 0, scale: 0.8}}
                whileInView={{opacity: 1, scale: 1}}
                viewport={{once: true}}
                transition={{delay: i * 0.1}}
                className="aspect-square rounded-2xl bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center text-6xl"
              >
                {['👨‍💻', '👩‍💻', '🧑‍💼', '👨‍🎨', '👩‍🔬', '🧑‍🚀', '👨‍🍳', '👩‍💼'][i-1]}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Form */}
      <section id="apply" className="py-24 bg-gradient-to-br from-violet-100 to-fuchsia-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            className="max-w-2xl mx-auto"
          >
            <div className="text-center mb-12">
              <div className="w-20 h-20 mx-auto mb-6 gradient-primary rounded-3xl flex items-center justify-center shadow-2xl">
                <Briefcase className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Откликнуться на вакансию</h2>
              <p className="text-lg text-gray-600">Заполните форму и мы свяжемся с вами в течение 48 часов</p>
            </div>

            <form className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Имя</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Иван Иванов" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="ivan@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Вакансия</label>
                <select className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:border-transparent">
                  <option>Senior Frontend Developer</option>
                  <option>Senior Backend Developer</option>
                  <option>Product Designer</option>
                  <option>Growth Marketing Manager</option>
                  <option>Customer Support Specialist</option>
                  <option>Другое</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Резюме</label>
                <input type="file" className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">О себе</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Расскажите о себе..." />
              </div>
              <button type="submit" className="w-full gradient-primary text-white py-4 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition">
                Отправить заявку
              </button>
            </form>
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

function BenefitCard({ icon: Icon, title, desc, color }: { icon: any; title: string; desc: string; color: string }) {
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
    <motion.div whileHover={{scale: 1.05}} className="text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/20 flex items-center justify-center">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <p className="text-5xl font-bold text-white mb-2">{value}</p>
      <p className="text-white/70">{label}</p>
    </motion.div>
  );
}

function VacancyCard({ department, title, location, type, salary, tags }: {
  department: string;
  title: string;
  location: string;
  type: string;
  salary: string;
  tags: string[];
}) {
  return (
    <motion.div
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true}}
      whileHover={{y: -5, scale: 1.01}}
      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition cursor-pointer"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">{department}</span>
            <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full flex items-center gap-1">
              <CheckCircle className="w-3 h-3" /> Active
            </span>
          </div>
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <div className="flex flex-wrap gap-4 text-gray-600 text-sm">
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {location}</span>
            <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {type}</span>
            <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> {salary}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className="flex flex-wrap gap-2 justify-end">
            {tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">{tag}</span>
            ))}
          </div>
          <button className="px-6 py-2 gradient-primary text-white rounded-xl font-medium hover:shadow-lg transition">
            Откликнуться
          </button>
        </div>
      </div>
    </motion.div>
  );
}
