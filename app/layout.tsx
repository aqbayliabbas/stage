import type { Metadata } from "next";
import localFont from "next/font/local";
import { ClerkProvider } from "@clerk/nextjs";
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
      <body className={`${denton.variable} ${barlow.variable} antialiased bg-off-white text-near-black`}>
        <ClerkProvider
          appearance={{
            layout: {
              socialButtonsPlacement: "top",
              socialButtonsVariant: "blockButton",
            },
            variables: {
              colorPrimary: "#f5b731",
              colorText: "#0a0a0b",
              colorTextSecondary: "#71717a",
              colorBackground: "#ffffff",
              colorInputBackground: "#ffffff",
              colorInputText: "#0a0a0b",
              borderRadius: "0.75rem",
              fontFamily: "var(--font-sans)",
            },
            elements: {
              card: "w-full max-w-[500px] shadow-premium border border-[#e4e4e7] bg-white p-10",
              headerTitle: "font-serif text-4xl font-bold tracking-tighter mb-2 text-[#0a0a0b]",
              headerSubtitle: "text-[16px] text-[#71717a] mb-4",
              formButtonPrimary: "bg-[#f5b731] text-white font-bold uppercase tracking-widest text-[13px] shadow-glow py-5 hover:bg-[#f5b731]/90 transition-all active:scale-[0.98] mt-4 border-none",
              socialButtonsBlockButton: "font-bold uppercase tracking-[0.1em] text-[11px] border-[#e4e4e7] bg-white text-[#0a0a0b] hover:bg-[#f4f4f5] transition-all py-4",
              formFieldLabel: "uppercase tracking-[0.2em] text-[11px] font-bold text-[#71717a] mb-2 mt-2",
              formFieldInput: "border-[#e4e4e7] focus:border-[#f5b731] transition-all py-4 px-5 rounded-xl bg-[#f4f4f5]/30 text-[#0a0a0b] text-[16px]",
              footerActionLink: "font-bold text-[#f5b731] hover:text-[#f5b731]/80 text-[14px]",
              footerActionText: "text-[#71717a] text-[14px]",
              dividerLine: "bg-[#e4e4e7]",
              dividerText: "uppercase tracking-[0.2em] text-[10px] font-bold text-[#71717a]",
              userButtonPopoverCard: "shadow-premium border border-[#e4e4e7] bg-white rounded-2xl overflow-hidden w-[320px]",
              userButtonPopoverActionButton: "hover:bg-[#f4f4f5] transition-colors py-3",
              userButtonPopoverActionButtonText: "font-sans font-medium text-[#0a0a0b] text-[15px]",
              userButtonOuterIdentifier: "font-bold text-[#0a0a0b] text-[15px]",
              identityPreviewText: "text-[#0a0a0b]",
              identityPreviewEditButtonIcon: "text-[#f5b731]",
            }
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
