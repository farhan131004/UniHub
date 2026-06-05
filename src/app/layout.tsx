import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "UniHub — Premium Uniform Solutions for Modern Institutions",
  description:
    "Custom school, college, corporate, healthcare, and hospitality uniforms designed for comfort, identity, and professionalism. Serving 500+ institutions across India.",
  keywords: [
    "uniform supplier",
    "school uniforms",
    "corporate uniforms",
    "hospital uniforms",
    "bulk uniforms",
    "custom uniforms",
    "uniform manufacturer",
    "college uniforms",
    "hotel uniforms",
    "industrial workwear",
  ],
  authors: [{ name: "UniHub" }],
  creator: "UniHub",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://unihub.in",
    siteName: "UniHub",
    title: "UniHub — Premium Uniform Solutions for Modern Institutions",
    description:
      "Custom uniforms for schools, colleges, corporates, hospitals, hotels and more. Quality fabrics, bulk manufacturing, fast delivery.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "UniHub" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "UniHub — Premium Uniform Solutions",
    description: "Custom uniforms for every institution.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
