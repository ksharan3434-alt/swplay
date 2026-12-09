import "./globals.css";
import { Inter } from "next/font/google";
import Header from "../components/Header";
import { DEMO } from "@/lib/demo";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "Science World Play",
  description: "Science World ki video aur live classes. Powered by RK Physics."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {DEMO && <div className="demo">Demo mode: sample data dikh raha hai. Login, upload aur database abhi band hain.</div>}
        <Header />
        {children}
        <footer className="footer">Powered by RK Physics</footer>
      </body>
    </html>
  );
}
