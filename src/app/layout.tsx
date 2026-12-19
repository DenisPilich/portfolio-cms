import type { Metadata } from "next";
import { DM_Sans, Fraunces, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageLoader } from "@/components/page-loader";
import { siteConfig } from "@/lib/site";
import "./globals.css";

/*
 * Fraunces — дисплейная антиква с мягкими засечками: ею набраны заголовки,
 * названия проектов и крупные слова в навыках. DM Sans — спокойный
 * геометрический гротеск для основного текста и интерфейса. Пара выбрана
 * намеренно: у первой есть характер, вторая не спорит с ней.
 */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

/**
 * Тема применяется до первой отрисовки.
 *
 * Скрипт намеренно крошечный и синхронный: он выполняется до того, как браузер
 * покажет разметку, поэтому пользователь не видит «вспышку» другой темы.
 * Это единственное место, где инлайн-скрипт оправдан.
 *
 * Светлая тема — основная: страница задумана как лист спецификации.
 * Тёмная включается кнопкой и запоминается в localStorage.
 *
 * Здесь же на <html> ставится класс js. На него завязано скрытие блоков
 * до появления при прокрутке: без JavaScript класс не появится, и содержимое
 * останется видимым, а не пропадёт.
 */
const themeScript = `(function(){try{document.documentElement.classList.add("js");var stored=localStorage.getItem("theme");if(stored==="dark"){document.documentElement.classList.add("dark")}}catch(error){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${fraunces.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <PageLoader />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
