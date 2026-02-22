'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {motion, AnimatePresence} from 'framer-motion';
import {Search, Shield, Zap, Coins, Star, Heart, MapPin, Calendar, Users, ChevronRight, Menu, X, Globe, Home, Building, TreePine, Waves, Mountain} from 'lucide-react';
import {useState} from 'react';
import {translations, type Locale} from '@/lib/translations';

const languages = [
  {code: 'ru', name: 'Русский', flag: '🇷🇺'},
  {code: 'en', name: 'English', flag: '🇬🇧'},
  {code: 'bg', name: 'Български', flag: '🇧🇬'},
  {code: 'ua', name: 'Українська', flag: '🇺🇦'},
  {code: 'de', name: 'Deutsch', flag: '🇩🇪'},
  {code: 'fr', name: 'Français', flag: '🇫🇷'},
  {code: 'es', name: 'Español', flag: '🇪🇸'},
  {code: 'pl', name: 'Polski', flag: '🇵🇱'},
  {code: 'tr', name: 'Türkçe', flag: '🇹🇷'},
];

const featuredProperties = [
  {id: 1, title: 'Luxury Villa in Bali', location: 'Bali, Indonesia', price: 450, rating: 4.97, reviews: 234, image: '🏡'},
  {id: 2, title: 'Modern Loft in Paris', location: 'Paris, France', price: 320, rating: 4.95, reviews: 189, image: '🏢'},
  {id: 3, title: 'Beach House in Maldives', location: 'Maldives', price: 890, rating: 4.99, reviews: 412, image: '🏖️'},
  {id: 4, title: 'Mountain Chalet in Alps', location: 'Swiss Alps', price: 560, rating: 4.96, reviews: 156, image: '🏔️'},
];

export default function HomePage({params}: {params: {locale: string}}) {
  const router = useRouter();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Все');

  const locale = (params.locale as Locale) || 'ru';
  const t = translations[locale] || translations.ru;
  const currentLang = languages.find(l => l.code === params.locale) || languages[0];

  const handleLanguageChange = (newLocale: string) => {
    router.push(`/${newLocale}`);
    setShowLangMenu(false);
  };

  const categories = [
    {icon: Home, label: t.categories.apartments, filter: 'apartments'},
    {icon: Building, label: t.categories.hotels, filter: 'hotels'},
    {icon: TreePine, label: t.categories.cabins, filter: 'cabins'},
    {icon: Waves, label: t.categories.beach, filter: 'beach'},
    {icon: Mountain, label: t.categories.mountain, filter: 'mountain'},
  ];

  const handleCategoryClick = (filter: string) => {
    setSelectedCategory(filter);
    router.push(`/${params.locale}/properties?category=${filter}`);
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href={`/${params.locale}`} className="flex items-center gap-2">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">O</span>
              </div>
              <span className="text-2xl font-bold text-gradient hidden sm:block">OpenBooking</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link href={`/${params.locale}/properties`} className="text-foreground/80 hover:text-foreground transition font-medium">{t.nav.properties}</Link>
              <Link href={`/${params.locale}/dashboard`} className="text-foreground/80 hover:text-foreground transition font-medium">{t.nav.dashboard}</Link>
            </nav>

            <div className="flex items-center gap-4">
              <div className="relative">
                <button onClick={() => setShowLangMenu(!showLangMenu)} className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-secondary transition">
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm font-medium">{currentLang.flag} {currentLang.name}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${showLangMenu ? 'rotate-90' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {showLangMenu && (
                    <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0, y: 10}} className="absolute right-0 mt-2 w-56 glass-card p-2 shadow-xl max-h-96 overflow-y-auto">
                      {languages.map((lang) => (
                        <button key={lang.code} onClick={() => handleLanguageChange(lang.code)} className={`w-full flex items-center gap-3 text-left px-4 py-3 rounded-lg hover:bg-secondary transition ${params.locale === lang.code ? 'bg-secondary' : ''}`}>
                          <span className="text-xl">{lang.flag}</span>
                          <span className="font-medium">{lang.name}</span>
                          {params.locale === lang.code && <Star className="w-4 h-4 ml-auto fill-primary text-primary" />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="hidden sm:flex items-center gap-3">
                <Link href={`/${params.locale}/auth/login`} className="px-6 py-2.5 rounded-full font-medium hover:bg-secondary transition">{t.nav.login}</Link>
                <Link href={`/${params.locale}/auth/signup`} className="px-6 py-2.5 gradient-primary text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all">{t.nav.signup}</Link>
              </div>

              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-full hover:bg-secondary">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{opacity: 0, height: 0}} animate={{opacity: 1, height: 'auto'}} exit={{opacity: 0, height: 0}} className="md:hidden glass border-t">
              <div className="container mx-auto px-4 py-6 space-y-4">
                <Link href={`/${params.locale}/properties`} className="block py-2 font-medium">{t.nav.properties}</Link>
                <Link href={`/${params.locale}/dashboard`} className="block py-2 font-medium">{t.nav.dashboard}</Link>
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-3">Язык / Language</p>
                  <div className="grid grid-cols-2 gap-2">
                    {languages.slice(0, 6).map((lang) => (
                      <button key={lang.code} onClick={() => handleLanguageChange(lang.code)} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${params.locale === lang.code ? 'bg-secondary' : 'hover:bg-secondary'}`}>
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t space-y-3">
                  <Link href={`/${params.locale}/auth/login`} className="block py-2.5 text-center rounded-full border font-medium">{t.nav.login}</Link>
                  <Link href={`/${params.locale}/auth/signup`} className="block py-2.5 text-center gradient-primary text-white rounded-full font-medium">{t.nav.signup}</Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 z-10" />
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="https://videos.pexels.com/video-files/3205914/3205914-uhd_2560_1440_25fps.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 container mx-auto px-4 text-center">
          <motion.h1 initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8}} className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6">{t.hero.title}</motion.h1>
          <motion.p initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8, delay: 0.2}} className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">{t.hero.subtitle}</motion.p>

          <motion.div initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8, delay: 0.4}} className="glass-card p-4 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-4 gap-3">
              <div className="md:col-span-2 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="text" placeholder={t.hero.search} className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/90 border-0 focus:ring-2 focus:ring-primary" />
              </div>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="date" className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/90 border-0 focus:ring-2 focus:ring-primary" />
              </div>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/90 border-0 focus:ring-2 focus:ring-primary">
                  <option>1 {t.properties.guests}</option>
                  <option>2 {t.properties.guests}</option>
                  <option>4+ {t.properties.guests}</option>
                </select>
              </div>
            </div>
            <motion.button whileHover={{scale: 1.02}} whileTap={{scale: 0.98}} className="mt-4 w-full gradient-primary text-white py-4 rounded-2xl font-semibold text-lg">
              <Search className="inline w-5 h-5 mr-2" /> {t.hero.searchButton}
            </motion.button>
          </motion.div>
        </div>

        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 1}} className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{y: [0, 10, 0]}} transition={{duration: 2, repeat: Infinity}} className="w-8 h-14 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="py-12 border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto scrollbar-thin pb-4">
            <motion.button
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              whileHover={{scale: 1.05}}
              whileTap={{scale: 0.95}}
              onClick={() => router.push(`/${params.locale}/properties`)}
              className={`flex flex-col items-center gap-2 min-w-[100px] p-4 rounded-2xl transition-all ${selectedCategory === 'Все' ? 'gradient-primary text-white shadow-lg' : 'bg-white hover:bg-secondary'}`}
            >
              <Search className="w-8 h-8" />
              <span className="text-sm font-medium">Все</span>
            </motion.button>
            {categories.map((cat, i) => (
              <motion.button
                key={cat.label}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                whileHover={{scale: 1.05, y: -5}}
                whileTap={{scale: 0.95}}
                onClick={() => handleCategoryClick(cat.filter)}
                className={`flex flex-col items-center gap-2 min-w-[100px] p-4 rounded-2xl transition-all ${selectedCategory === cat.filter ? 'gradient-primary text-white shadow-lg' : 'bg-white hover:bg-secondary'}`}
                transition={{delay: i * 0.05}}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${selectedCategory === cat.filter ? 'bg-white/20' : 'bg-secondary'}`}>
                  <cat.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium">{cat.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.featured.title}</h2>
              <p className="text-lg text-muted-foreground">Подборка премиум жилья</p>
            </div>
            <Link href={`/${params.locale}/properties`} className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">{t.featured.all} <ChevronRight className="w-5 h-5" /></Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProperties.map((property, i) => (
              <motion.div key={property.id} initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{delay: i * 0.1}}>
                <Link href={`/${params.locale}/properties/${property.id}`} className="group block">
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-4">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                    <div className="w-full h-full bg-secondary flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500">{property.image}</div>
                    <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center z-20 hover:scale-110 transition"><Heart className="w-5 h-5 text-gray-600" /></button>
                    <div className="absolute bottom-4 left-4 z-20 text-white">
                      <div className="flex items-center gap-1 mb-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /><span className="font-semibold">{property.rating}</span><span className="text-white/80">({property.reviews})</span></div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition">{property.title}</h3>
                  <p className="text-muted-foreground text-sm mb-2">{property.location}</p>
                  <p className="text-xl font-bold">${property.price}<span className="text-sm font-normal text-muted-foreground"> {t.featured.perNight}</span></p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">{t.features.title}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon={Shield} title={t.features.escrow} desc={t.features.escrowDesc} gradient="from-blue-500 to-cyan-500" />
            <FeatureCard icon={Coins} title={t.features.fees} desc={t.features.feesDesc} gradient="from-amber-500 to-orange-500" />
            <FeatureCard icon={Zap} title={t.features.instant} desc={t.features.instantDesc} gradient="from-violet-500 to-purple-500" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 gradient-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatItem value="50K+" label={t.stats.properties} />
            <StatItem value="1.2M" label={t.stats.guests} />
            <StatItem value="190+" label={t.stats.countries} />
            <StatItem value="4.9" label={t.stats.rating} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center"><span className="text-white font-bold text-xl">O</span></div>
                <span className="text-2xl font-bold">OpenBooking</span>
              </div>
              <p className="text-gray-400 mb-6">Будущее путешествий. Децентрализованно и безопасно.</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:gradient-primary transition"><Globe className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:gradient-primary transition"><Shield className="w-5 h-5" /></a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 flex items-center gap-2"><Building className="w-5 h-5 text-primary" /> {t.footer.about}</h4>
              <ul className="space-y-3">
                <li><Link href={`/${params.locale}/about`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> О компании</Link></li>
                <li><Link href={`/${params.locale}/careers`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> {t.footer.career}</Link></li>
                <li><Link href={`/${params.locale}/press`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> Пресс-центр</Link></li>
                <li><Link href={`/${params.locale}/blog`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> Блог</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 flex items-center gap-2"><Shield className="w-5 h-5 text-primary" /> {t.footer.help}</h4>
              <ul className="space-y-3">
                <li><Link href={`/${params.locale}/help`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> Центр помощи</Link></li>
                <li><Link href={`/${params.locale}/safety`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> Безопасность</Link></li>
                <li><Link href={`/${params.locale}/contact`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> {t.footer.contact}</Link></li>
                <li><Link href={`/${params.locale}/faq`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 flex items-center gap-2"><Star className="w-5 h-5 text-primary" /> {t.footer.terms}</h4>
              <ul className="space-y-3">
                <li><Link href={`/${params.locale}/terms`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> Условия использования</Link></li>
                <li><Link href={`/${params.locale}/privacy`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> {t.footer.privacy}</Link></li>
                <li><Link href={`/${params.locale}/cookies`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> Cookies</Link></li>
                <li><Link href={`/${params.locale}/escrow`} className="text-gray-400 hover:text-white transition flex items-center gap-2 group"><ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" /> Escrow защита</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">{t.footer.copyright}</p>
              <div className="flex gap-6 text-sm text-gray-400">
                <span>🔒 Безопасные платежи</span>
                <span>⭐ Премиум качество</span>
                <span>🌍 190+ стран</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon: Icon, title, desc, gradient }: { icon: any; title: string; desc: string; gradient: string }) {
  return (
    <motion.div whileHover={{y: -10}} className="glass-card p-8 hover:shadow-2xl transition">
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${gradient} flex items-center justify-center mb-6`}><Icon className="w-8 h-8 text-white" /></div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (<div className="text-center"><div className="text-5xl md:text-6xl font-bold text-white mb-2">{value}</div><div className="text-white/70">{label}</div></div>);
}
