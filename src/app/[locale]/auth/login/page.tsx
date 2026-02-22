'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useState, useEffect} from 'react';
import {motion} from 'framer-motion';
import {Calendar, MapPin, Users, Star, Shield, Zap} from 'lucide-react';

export default function LoginPage({params}: {params: {locale: string}}) {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Demo: redirect after 1s
    setTimeout(() => {
      router.push(`/${params.locale}/dashboard`);
      setLoading(false);
    }, 1000);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-100 to-fuchsia-100 py-12 px-4">
      <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="w-full max-w-md">
        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <Link href={`/${params.locale}`} className="inline-flex items-center gap-2 mb-4">
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">O</span>
              </div>
            </Link>
            <h1 className="text-3xl font-bold mb-2">{isLogin ? 'Вход' : 'Регистрация'}</h1>
            <p className="text-muted-foreground">
              {isLogin ? 'С возвращением!' : 'Создайте аккаунт'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 rounded-xl border bg-white focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Пароль</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-4 py-3 rounded-xl border bg-white focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="••••••••" />
            </div>

            <motion.button whileHover={{scale: 1.02}} whileTap={{scale: 0.98}} type="submit" disabled={loading} className="w-full gradient-primary text-white py-3 rounded-xl font-semibold disabled:opacity-50">
              {loading ? 'Загрузка...' : isLogin ? 'Войти' : 'Создать аккаунт'}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => setIsLogin(!isLogin)} className="text-primary hover:underline">
              {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
            </button>
          </div>

          <div className="mt-8 pt-6 border-t space-y-3">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Shield className="w-5 h-5" />
              <span>Безопасное хранение данных</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Zap className="w-5 h-5" />
              <span>Мгновенный доступ</span>
            </div>
          </div>
        </div>

        <p className="text-center mt-6 text-muted-foreground text-sm">
          Продолжая, вы соглашаетесь с{' '}
          <Link href="#" className="text-primary hover:underline">условиями</Link>
          {' '}и{' '}
          <Link href="#" className="text-primary hover:underline">конфиденциальностью</Link>
        </p>
      </motion.div>
    </main>
  );
}
