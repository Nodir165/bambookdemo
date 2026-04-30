"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../../../components/Navbar";
import Container from "../../../components/Container";

export default function ProductDetailPage({ params }: any) {
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  // Namuna mahsulot (Aslida buni params.id orqali fetch qilasiz)
  const product = {
    name: "Premium Bambukdan Dekorativ Savat",
    price: 125000,
    description: "Ushbu savat 100% tabiiy bambukdan qo'lda to'qilgan bo'lib, uyingiz interyeriga o'zgacha iliqlik va ekologik ruh bag'ishlaydi. Chidamliligi va nafis dizayni bilan ajralib turadi.",
    details: [
      "Material: 100% Tabiiy Bambuk",
      "O'lchamlari: 30x30x25 sm",
      "Vazni: 450 gr",
      "Ishlab chiqaruvchi: O'zbekiston (Qo'l mehnati)"
    ],
    images: [
      "https://images.unsplash.com/photo-1591084728795-1149fb3a28c2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544965850-6f8a66788f9b?q=80&w=1200&auto=format&fit=crop"
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <Container className="py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
          
          {/* 1. Chap taraf: Rasm Galereyasi */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="aspect-square overflow-hidden rounded-[2.5rem] bg-stone-100 border border-stone-100">
              <img 
                src={product.images[0]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden border-2 border-stone-100 cursor-pointer hover:border-green-500 transition-all">
                  <img src={img} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* 2. O'ng taraf: Ma'lumotlar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            {/* Badge & Title */}
            <div className="mb-6">
              <span className="text-green-600 font-bold text-sm tracking-widest uppercase mb-2 block tracking-[0.2em]">
                Qo'l Mehnati • 100% Eco
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-stone-900 leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-3xl font-black text-stone-950">
                {product.price.toLocaleString()} so‘m
              </span>
              <span className="text-stone-400 line-through text-lg">150,000 so'm</span>
            </div>

            {/* Description */}
            <p className="text-stone-600 text-lg leading-relaxed mb-10 border-l-4 border-green-500 pl-6 italic">
              "{product.description}"
            </p>

            {/* Options (Size Selection) */}
            <div className="mb-8">
              <h3 className="font-bold text-stone-900 mb-4">O'lchamni tanlang:</h3>
              <div className="flex gap-3">
                {["S", "M", "L"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 rounded-2xl font-bold transition-all border-2 ${
                      selectedSize === size 
                      ? "bg-stone-900 border-stone-900 text-white shadow-xl scale-110" 
                      : "bg-white border-stone-200 text-stone-600 hover:border-stone-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-stone-100">
              <div className="flex items-center justify-between border-2 border-stone-100 rounded-full px-4 py-2 w-full sm:w-36">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-xl font-bold text-stone-400 hover:text-stone-900 px-2">-</button>
                <span className="font-bold text-stone-900">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="text-xl font-bold text-stone-400 hover:text-stone-900 px-2">+</button>
              </div>

              <button className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-full shadow-lg shadow-green-100 transition-all hover:-translate-y-1 active:translate-y-0">
                Savatchaga qo'shish
              </button>
            </div>

            {/* Product Details List */}
            <div className="mt-12 space-y-3">
              {product.details.map((detail, index) => (
                <div key={index} className="flex items-center gap-3 text-stone-500 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  {detail}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}