import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientProviders from "../providers/ClientProviders";
import AuthWrapper from "./components/auth/AuthWrapper";
import ClientAnonAadhaarProvider from "./components/auth/ClientAnonAadhaarProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OushadhiChain - Sacred Ayurvedic Traceability",
  description: "Blockchain-powered traceability for authentic Ayurvedic herbs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClerkProvider
          publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
          afterSignInUrl="http://localhost:3000/anon-auth"
          afterSignUpUrl="http://localhost:3000/anon-auth"
        >
          <ClientProviders>
            <ClientAnonAadhaarProvider>
              <AuthWrapper>{children}</AuthWrapper>
            </ClientAnonAadhaarProvider>
          </ClientProviders>
        </ClerkProvider>
      </body>
    </html>
  );
}
