import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";

// components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";
import MotionProvider from "@/components/MotionProvider";

// i18n
import { LanguageProvider } from "@/contexts/LanguageContext";
import { isLocale, locales } from "@/lib/i18n";
import en from "@/locales/en.json";
import es from "@/locales/es.json";

const dictionaries = { en, es };

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrainsMono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// prerender /en and /es; any other prefix is a 404
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { meta } = dictionaries[lang] || dictionaries.en;

  return {
    metadataBase: new URL("https://albertllica.vercel.app"),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", es: "/es", "x-default": "/" },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      locale: lang === "es" ? "es_PE" : "en_US",
      type: "website",
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang}>
      <body className={`${jetbrainsMono.variable} ${inter.variable} min-h-screen flex flex-col`}>
        <LanguageProvider lang={lang}>
          <MotionProvider>
            <Header />
            <StairTransition />
            <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
