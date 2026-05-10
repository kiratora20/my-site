import "./globals.css";
import { Zen_Maru_Gothic } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const zenMaru = Zen_Maru_Gothic({
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "早稲田大学お助けくん",
  description: "空き教室・混雑・バイト情報で早稲田生をお助けするサイト",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={zenMaru.className}>
      <body className="flex min-h-screen flex-col bg-[#fffaf5] font-medium text-neutral-900 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
