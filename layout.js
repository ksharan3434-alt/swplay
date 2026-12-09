import "./globals.css";
import { Inter } from "next/font/google";
import Header from "../components/Header";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "Science World Play",
  description: "Science World ki video aur live classes. Powered by RK Physics."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        {children}
        <footer className="footer">Powered by RK Physics</footer>
      </body>
    </html>
  );
}
