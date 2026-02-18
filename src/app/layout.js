import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/organism/Header";
import "@/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head><title>Header</title></head>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
