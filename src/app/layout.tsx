import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jambo Bar and Restaurant | Ggaba Road, Makindye — Kampala",
  description:
    "Welcome to Jambo Bar and Restaurant on Ggaba Road, Makindye. Enjoy the best local cuisine, cold drinks, and vibrant atmosphere in Kampala. Open daily 9AM–10PM.",
  keywords: [
    "Jambo Bar",
    "Jambo Restaurant",
    "Ggaba Road",
    "Makindye",
    "Kampala",
    "Ugandan food",
    "bar and restaurant",
    "local cuisine",
    "drinks Kampala",
  ],
  openGraph: {
    title: "Jambo Bar and Restaurant | Ggaba Road, Makindye",
    description:
      "Welcome to Jambo Bar and Restaurant on Ggaba Road, Makindye. Best local cuisine, cold drinks, and great atmosphere in Kampala.",
    type: "website",
    locale: "en_UG",
    siteName: "Jambo Bar and Restaurant",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background font-[var(--font-body)] text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
