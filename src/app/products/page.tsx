"use client";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import Container from "../../components/Container";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";
import { motion } from "framer-motion";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("Barchasi");
  
  const categories = ["Barchasi", "Oshxona", "Yotoqxona", "Dekor", "Bog'"];

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <Navbar />

      {/* 1. Page Header - Sarlavha va Navigatsiya */}
      <header className="bg-white border-b border-stone-100 pt-12 pb-8">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-400 mb-3">
                <a href="/" className="hover:text-green-600">Asosiy</a>
                <span>/</span>
                <span className="text-stone-900">Do'kon</span>
              </nav>
              <h1 className="text-4xl md:text-5xl font-black text-stone-950 tracking-tight">
                Barcha Mahsulotlar
              </h1>
              <p className="mt-3 text-stone-500 max-w-md text-lg">
                Siz uchun saralangan {products.length} ta ekologik va sifatli bambuk buyumlari.
              </p>
            </div>

            {/* 2. Quick Filters - Tezkor filtrlar */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat
                      ? "bg-stone-900 text-white shadow-lg"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </header>

      {/* 3. Product Grid Section */}
      <section className="py-12 md:py-20">
        <Container>
          {/* Grid Layout */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12"
          >
            {products.map((p, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                key={p.id}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </motion.div>

          {/* 4. Empty State - Agar mahsulot topilmasa */}
          {products.length === 0 && (
            <div className="text-center py-40">
              <span className="text-6xl">📦</span>
              <h3 className="mt-4 text-xl font-bold text-stone-900">Mahsulotlar topilmadi</h3>
              <p className="text-stone-500">Tez orada yangi to'plamlar qo'shiladi.</p>
            </div>
          )}
        </Container>
      </section>

      {/* 5. Newsletter / Info Section (Detail qo'shimcha) */}
      <section className="bg-green-600 py-16">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-white">
              <h2 className="text-3xl font-black mb-2">Yangi chegirmalardan xabardor bo'ling</h2>
              <p className="text-green-100 opacity-90 font-medium">Elektron pochtangizni qoldiring va 10% kuponni qo'lga kiriting.</p>
            </div>
            <div className="w-full md:w-auto flex gap-2">
              <input 
                type="email" 
                placeholder="Email manzilingiz" 
                className="px-6 py-4 rounded-full w-full md:w-80 outline-none focus:ring-4 focus:ring-green-400/50 transition-all"
              />
              <button className="bg-stone-900 text-white px-8 py-4 rounded-full font-bold hover:bg-stone-800 transition-colors">
                Yuborish
              </button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}