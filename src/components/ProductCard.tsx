"use client";
import { useCart } from "../context/CartContext";
import { Heart, ShoppingCart, Plus, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProductCard({ product }: any) {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const isLiked = wishlist?.some((p: any) => p.id === product.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative bg-white rounded-[2.5rem] p-2 sm:p-3 border border-stone-100 shadow-sm hover:shadow-2xl hover:shadow-green-100/50 transition-all duration-500 w-full"
    >
      {/* 1. Rasm Konteyneri */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-stone-50">
        <Link href={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
          />
        </Link>
        
        {/* Yuqori qatlam tugmalari */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
          {/* Badge */}
          <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm">
            <span className="text-[10px] font-black uppercase tracking-tighter text-green-700">Premium</span>
          </div>

          {/* Like Tugmasi */}
          <button
            onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
            className="p-2.5 rounded-full bg-white/90 backdrop-blur-md shadow-sm transition-all hover:bg-white hover:scale-110 active:scale-90"
          >
            <Heart 
              size={18} 
              fill={isLiked ? "#ef4444" : "none"} 
              className={`transition-colors ${isLiked ? "text-red-500" : "text-stone-400"}`} 
            />
          </button>
        </div>

        {/* Quick View Overlay (Faqat desktop uchun) */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:block" />
      </div>

      {/* 2. Ma'lumotlar Qismi */}
      <div className="p-3 sm:p-4">
        <div className="min-h-[60px]">
          <Link href={`/products/${product.id}`}>
            <h2 className="font-bold text-stone-800 text-base sm:text-lg leading-snug group-hover:text-green-700 transition-colors line-clamp-2">
              {product.name}
            </h2>
          </Link>
          <div className="flex items-center gap-2 mt-1">
             <div className="w-1 h-1 rounded-full bg-green-500" />
             <span className="text-stone-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
               Handmade
             </span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 sm:mt-6">
          <div className="flex flex-col">
            <span className="text-stone-400 text-[10px] font-bold uppercase">Narxi</span>
            <span className="text-lg sm:text-xl font-black text-stone-950 tracking-tight">
              {product.price?.toLocaleString()} 
              <span className="text-xs font-medium ml-1 text-stone-500">UZS</span>
            </span>
          </div>

          {/* Cart Tugmasi - Responsive (Telefonda kichikroq, Desktopda matn bilan) */}
          <button
            onClick={() => addToCart(product)}
            className="relative flex items-center justify-center bg-stone-950 text-white rounded-full transition-all duration-300 hover:bg-green-600 shadow-xl shadow-stone-200 hover:shadow-green-200 active:scale-90 overflow-hidden group/btn h-10 w-10 sm:h-12 sm:w-auto sm:px-5"
          >
            <span className="hidden sm:inline text-xs font-black uppercase tracking-tight mr-2">Savatga</span>
            <Plus size={18} strokeWidth={3} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}