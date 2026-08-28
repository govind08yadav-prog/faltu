import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { Nav } from "@/components/nav";

export const metadata: Metadata = { title: "Faltu — Fake it till you make it", description: "An imaginary shopping experience." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><CartProvider><Nav />{children}<footer className="border-t-2 border-ink px-5 py-8 text-center text-sm font-medium">Faltu is an imaginary shopping experience. No money is charged. <span className="font-bold">Faltu may earn a commission from qualifying purchases.</span></footer></CartProvider></body></html>;
}
