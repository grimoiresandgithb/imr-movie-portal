/**
 * File: layout.tsx
 * Author: Alyssa DaCosta
 * This file defines the shared layout of the movie portal. 
 * It receives the page content through the children prop.
 * It establishes the global page structure and visual styling.
 * The output is a consistent layout across the application.
 */

// Imports
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";

// Page metadata
export const metadata: Metadata = {
  title: "IMR | Movie Portal",
  description: "Internet Movies Rental Company movie management portal.",
};

// Props interface
interface LayoutProps {
  children: ReactNode;
}

// Root layout component
const RootLayout = ({ children }: LayoutProps) => {
  return (
    <html lang="en">
      <body className="bg-background text-foreground font-body min-h-screen flex flex-col">

        {/* Shared navigation */}
        <Navbar />

        {/* Main page content */}
        <div className="flex-1">
          {children}
        </div>

        {/* Shared footer */}
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;