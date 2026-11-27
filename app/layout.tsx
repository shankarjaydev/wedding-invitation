import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://wedding-invitation-eight-nu-66.vercel.app"
  ),
  title: "Shankar & Valli Wedding",
  description:
    "Join us for Shankar and Valli's wedding celebration on Friday, 11th December 2026 at 4:10 AM (early hrs. of Saturday) Tula Lagnam at J.K. CONVENTION, Velpuru.",
  openGraph: {
    type: "website",
    title: "Shankar & Valli Wedding",
    description:
      "We cordially invite you to celebrate the wedding of Shankar & Valli on Friday, 11th December 2026 at 4:10 AM (early hrs. of Saturday) Tula Lagnam at J.K. CONVENTION, Velpuru.",
    images: [
      {
        url: "/invite.jpg?v=7",
        width: 705,
        height: 1024,
        type: "image/jpeg",
        alt: "Shankar & Valli Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shankar & Valli Wedding",
    description:
      "We cordially invite you to celebrate the wedding of Shankar & Valli on Friday, 11th December 2026 at 4:10 AM (early hrs. of Saturday) Tula Lagnam at J.K. CONVENTION, Velpuru.",
    images: ["/invite.jpg?v=7"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Great+Vibes&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#c4a15b] selection:text-[#3f2219]">
        {children}
      </body>
    </html>
  );
}
