"use client";
import { useCart } from "../../context/CartContext";
import Navbar from "../../components/Navbar";
import ProductCard from "../../components/ProductCard"; // Avvalroq yaratgan komponentimiz
import { Heart, ArrowLeft, Ghost } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useCart();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* --- 1. Sarlavha qismi --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-green-600 font-bold text-sm uppercase tracking-widest mb-2">
              <Heart size={16} fill="currentColor" />
              <span>Sizning tanlovingiz</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-stone-900 tracking-tight">
              Yoqtirganlar
            </h1>
          </div>
          
          <Link 
            href="/products" 
            className="inline-flex items-center gap-2 text-stone-500 hover:text-stone-900 font-semibold transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Xaridni davom ettirish
          </Link>
        </div>

        {/* --- 2. Wishlist Kontenti --- */}
        {wishlist.length === 0 ? (
          /* --- Bo'sh holat --- */
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 rounded-[3rem] bg-stone-50 border border-stone-100"
          >
            <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6">
              <Ghost size={40} className="text-stone-300" />
            </div>
            <h2 className="text-2xl font-bold text-stone-800 mb-2">Ro'yxat bo'sh</h2>
            <p className="text-stone-500 mb-8">Sizga yoqqan mahsulotlarni shu yerda saqlashingiz mumkin.</p>
            <Link 
              href="/products" 
              className="bg-green-600 text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-green-100 hover:bg-green-700 transition-all active:scale-95"
            >
              Do'konga o'tish
            </Link>
          </motion.div>
        ) : (
          /* --- Mahsulotlar Gridi --- */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-10">
            <AnimatePresence mode="popLayout">
              {wishlist.map((product: any) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  className="relative"
                >
                  {/* Avvalroq yaratgan ProductCard komponentimizni qayta ishlatamiz */}
                  <ProductCard product={product} />
                  
                  {/* O'chirish tugmasi (ustiga qo'shimcha qatlam) */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-6 left-6 z-20 bg-red-500 text-white p-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                    title="O'chirish"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* --- 3. Pastki tavsiya (Footer info) --- */}
        {wishlist.length > 0 && (
          <div className="mt-20 p-8 rounded-[2.5rem] bg-stone-900 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold italic">Tanlovda yordam kerakmi?</h3>
              <p className="text-stone-400">Bizning mutaxassislar sizga eng yaxshi bambuk mahsulotini tanlashda ko'maklashadi.</p>
            </div>
            <button className="bg-white text-stone-900 px-8 py-3 rounded-full font-bold hover:bg-green-500 hover:text-white transition-all whitespace-nowrap">
              Mutaxassis bilan bog'lanish
            </button>
          </div>
        )}
      </main>
    </div>
  );
}