import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const denton = localFont({
  src: [
    {
      path: "../public/fonts/denton-font/DentonTest-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/denton-font/DentonTest-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/denton-font/DentonTest-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/denton-font/DentonTest-ExtraBold.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/denton-font/DentonTest-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-serif",
});

const barlow = localFont({
  src: [
    {
      path: "../public/fonts/Barlow/Barlow-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/Barlow/Barlow-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/fonts/Barlow/Barlow-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Barlow/Barlow-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Barlow/Barlow-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Barlow/Barlow-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/Barlow/Barlow-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Barlow/Barlow-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/Barlow/Barlow-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Stage | Your Brand Deserves a Real Strategy",
  description: "Stage builds your complete brand strategy in one session. The positioning, audience, values, and voice that a $5,000 strategist would take weeks to deliver.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${denton.variable} ${barlow.variable} antialiased bg-off-white text-near-black`}>
        {children}
      </body>
    </html>
  );
}
