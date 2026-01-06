"use client"; 
import { Toaster } from "sonner";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
 

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
         
      >
        <Navbar/>
        {children}
        <Footer/>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
