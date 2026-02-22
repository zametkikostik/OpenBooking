import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            OpenBooking
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Децентрализованная платформа бронирования жилья с Escrow-защитой
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/auth/login"
              className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition"
            >
              Войти
            </Link>
            <Link
              href="/properties"
              className="border border-primary-600 text-primary-600 px-8 py-3 rounded-lg hover:bg-primary-50 transition"
            >
              Найти жильё
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Преимущества
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon="🔒"
            title="Escrow-защита"
            description="Деньги блокируются до заселения и защищают обе стороны"
          />
          <FeatureCard
            icon="💰"
            title="Низкие комиссии"
            description="Комиссия платформы всего 5-12% вместо 20-30% у конкурентов"
          />
          <FeatureCard
            icon="⚡"
            title="Без посредников"
            description="Прямое взаимодействие между гостем и хозяином"
          />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Как это работает
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <StepCard
              number="1"
              title="Бронирование"
              description="Выберите жильё и создайте бронь"
            />
            <StepCard
              number="2"
              title="Оплата в Escrow"
              description="Деньги блокируются в защищённом хранилище"
            />
            <StepCard
              number="3"
              title="Заселение"
              description="Заселяйтесь и наслаждайтесь отдыхом"
            />
            <StepCard
              number="4"
              title="Выплата хозяину"
              description="После выезда деньги переводятся хозяину"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p>© 2026 OpenBooking. Все права защищены.</p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="text-center p-6">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
        {number}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}
