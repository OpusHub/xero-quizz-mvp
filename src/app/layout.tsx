import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800", "900"],
    variable: "--font-poppins",
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "Xero! | Descubra Seu Perfume Ideal em 2 Minutos",
        template: "%s | Xero! Perfume Quiz",
    },
    description: "Quiz inteligente que encontra o perfume perfeito para voce em 2 minutos. Guiado por Mr. Xeroso, seu perfumista de faro infalivel. 7 arquetipos olfativos, 60+ perfumes curados.",
    keywords: ["perfume", "quiz de perfume", "fragrancia", "recomendacao de perfume", "perfume ideal", "arquetipo olfativo", "perfume masculino", "perfume feminino", "melhor perfume", "teste de perfume"],
    authors: [{ name: "Xero! Perfume Quiz" }],
    creator: "Xero!",
    metadataBase: new URL("https://xero.com.br"),
    openGraph: {
        title: "Xero! | Descubra Seu Perfume Ideal em 2 Minutos",
        description: "Quiz inteligente com 7 arquetipos olfativos. Encontre os 5 perfumes perfeitos para voce.",
        url: "https://xero.com.br",
        siteName: "Xero! Perfume Quiz",
        locale: "pt_BR",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Xero! | Descubra Seu Perfume Ideal",
        description: "Quiz inteligente que encontra o perfume perfeito para voce em 2 minutos.",
        creator: "@xero_perfume",
    },
    robots: {
        index: true,
        follow: true,
    },
    category: "beauty",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`}>
            <body className="font-inter antialiased">
                {children}
            </body>
        </html>
    );
}
