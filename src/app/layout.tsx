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
 * Класс js ставится до первой отрисовки.
 *
 * На него завязаны заставка и входная анимация: без JavaScript класс
 * не появится, загрузчик скроется сам средствами CSS, а текст первого
 * экрана останется видимым. Тема у сайта одна — тёмная, поэтому её
 * выбор здесь больше не хранится и не применяется.
 */
const jsScript = `(function(){try{document.documentElement.classList.add("js")}catch(error){}})();`;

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
      className={`dark ${dmSans.variable} ${fraunces.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsScript }} />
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
