import '../globals.css';

const locales = ['ru', 'en', 'bg', 'ua', 'de', 'fr', 'es', 'pl', 'tr'];

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({
  children,
  params: {locale}
}: {
  children: React.ReactNode;
  params: {locale: string};
}) {
  if (!locales.includes(locale)) {
    return (
      <html lang="en">
        <body>
          <div className="min-h-screen flex items-center justify-center">
            <h1>404 - Locale not found</h1>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang={locale}>
      <body>
        {children}
      </body>
    </html>
  );
}
