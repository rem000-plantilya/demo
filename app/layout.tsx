import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { Toaster } from "react-hot-toast";
import type { AppProps } from 'next/app'
config.autoAddCss = false;


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Open Store",
  description: "Open ecommerce for all. To help sellers to promote and have there own website.",
};

export default function RootLayout({
  children,pageProps
}: Readonly<{
  children: React.ReactNode;
  pageProps:AppProps
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-theme='fantasy'
    >
      <body className="min-h-full flex flex-col">
        <div><Toaster /></div>
        <ClerkProvider
          {...pageProps}
          appearance={{
            cssLayerName: 'clerk',
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
