import type { Metadata } from "next";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DestinyTooltipProvider } from "@/components/motion/DestinyTooltip";
import { PointerParallaxProvider } from "@/components/motion/ReverseParallax";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { githubAvatarFaviconUrl, mateusNavarro } from "@/constants";

type AppLocale = (typeof routing.locales)[number];

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const isPt = locale === "pt-br";
    const title = isPt
        ? "Mateus Navarro — Desenvolvedor de Software Mobile"
        : "Mateus Navarro — Mobile Software Developer";
    const description = isPt
        ? "Portfólio de Mateus Navarro: aplicativos Flutter, Clean Architecture, projetos Open Source e CI/CD."
        : "Portfolio of Mateus Navarro: Flutter mobile apps, Clean Architecture, Open Source contributions, and CI/CD.";

    return {
        metadataBase: new URL("https://mateusnavarro77.vercel.app"),
        title,
        description,
        creator: mateusNavarro,
        icons: githubAvatarFaviconUrl,
        authors: [
            {
                name: mateusNavarro,
            },
        ],
        openGraph: {
            type: "website",
            siteName: mateusNavarro,
            title,
            description,
            locale: isPt ? "pt_BR" : "en_US",
            url: `/${locale}`,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
    };
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}>) {
    const { locale } = await params;

    if (!routing.locales.includes(locale as AppLocale)) {
        notFound();
    }

    const messages = await getMessages();

    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <PointerParallaxProvider>
                <DestinyTooltipProvider>
                    <Navbar />
                    {children}
                    <Footer />
                </DestinyTooltipProvider>
            </PointerParallaxProvider>
        </NextIntlClientProvider>
    );
}
