"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../context/CartContext"; // CartContext'dan ma'lumot olish
import { ShoppingBag, Heart, Menu, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { cart, wishlist } = useCart(); // Savatcha va wishlist miqdori uchun

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-[100] w-full border-b border-stone-100 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          
          {/* --- 1. LOGO --- */}
          <Link href="/" className="flex items-center gap-2 group z-[110]">
            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-white transform transition-transform group-hover:rotate-12">
              <span className="text-xl">🌿</span>
            </div>
            <span className="font-black text-xl tracking-tighter text-stone-900 hidden sm:block">
              BAMBUK
            </span>
          </Link>

          {/* --- 2. DESKTOP NAV --- */}
          <div className="hidden md:flex items-center bg-stone-100/50 p-1 rounded-full border border-stone-200/50">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-6 py-2 text-sm font-bold rounded-full transition-all duration-300 ${
                    isActive 
                      ? "bg-white text-green-700 shadow-sm" 
                      : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* --- 3. ICONS & ACTIONS --- */}
          <div className="flex items-center gap-2 md:gap-4 z-[110]">
            {/* Wishlist */}
            <Link href="/wishlist" className="relative p-2 text-stone-600 hover:bg-stone-50 rounded-full transition-colors">
              <Heart size={22} strokeWidth={2.5} />
              {wishlist?.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full ring-2 ring-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative p-2 text-stone-600 hover:bg-stone-50 rounded-full transition-colors">
              <ShoppingBag size={22} strokeWidth={2.5} />
              {cart?.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-green-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full ring-2 ring-white">
                  {cart.length}
                </span>
              )}
            </Link>

            {/* User / Login */}
            <button className="hidden sm:flex p-2 text-stone-600 hover:bg-stone-50 rounded-full">
              <User size={22} strokeWidth={2.5} />
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 ml-2 bg-stone-900 text-white rounded-xl active:scale-90 transition-transform"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* --- 4. MOBILE MENU (Full Screen Overlay) --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-stone-200 shadow-2xl md:hidden overflow-hidden"
          >
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex flex-col p-4 rounded-2xl border ${
                      pathname === link.href 
                        ? "bg-green-50 border-green-200 text-green-700" 
                        : "bg-stone-50 border-stone-100 text-stone-600"
                    }`}
                  >
                    <span className="text-sm font-bold">{link.name}</span>
                  </Link>
                ))}
              </div>
              
              <div className="pt-4 space-y-3">
                <button className="w-full py-4 rounded-2xl bg-stone-900 text-white font-bold flex items-center justify-center gap-2">
                  <User size={18} /> Profile ga kirish
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}