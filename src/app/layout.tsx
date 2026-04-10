import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://shineelectricity.com"),
  title: "Shine Electricity | Residential Electrical Services",
  description:
    "Professional residential electrical services. Safe, efficient, and modern solutions for your home.",
  openGraph: {
    title: "Shine Electricity",
    description: "Reliable electrical services for modern homes",
    url: "https://shineelectricity.com",
    siteName: "Shine Electricity",
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}