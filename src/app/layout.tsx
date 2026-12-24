import { Black_Ops_One, Quicksand } from "next/font/google";
import "./globals.css";

const blackOpsOne = Black_Ops_One({
    variable: "--font-display",
    subsets: ["latin"],
    weight: ["400"],
});

const quicksand = Quicksand({
    variable: "--font-sans",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const themeInitScript = `
try {
  var t = localStorage.getItem("portfolio-theme");
  var scheme = t === "dark" ? "dark" : "light";
  var meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute("content", scheme);
  document.documentElement.dataset.theme = scheme;
} catch (e) {}
`.trim();

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="en"
            data-theme="light"
            className="scroll-smooth"
            suppressHydrationWarning
        >
            <head>
                <meta name="color-scheme" content="light" />
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            </head>
            <body
                suppressHydrationWarning
                className={`${blackOpsOne.variable} ${quicksand.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
