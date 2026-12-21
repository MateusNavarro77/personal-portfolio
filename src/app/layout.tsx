import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
    variable: "--font-display",
    subsets: ["latin"],
    weight: ["600", "700", "800"],
});

const inter = Inter({
    variable: "--font-sans",
    subsets: ["latin"],
    weight: ["400", "500", "600"],
});

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="scroll-smooth" suppressHydrationWarning>
            <body
                suppressHydrationWarning
                className={`${plusJakartaSans.variable} ${inter.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
