"use client";
import { motion } from "framer-motion";
import Link from "next/link";
// Container komponentini import qilishni unutmang
// import Container from "./Container"; 

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    },
  };

  return (
    <section className="relative bg-white overflow-hidden isolate border-b border-stone-100">
      {/* 1. Fon Dekoratsiyasi - Mobil uchun 'hidden' yoki kichraytirilgan */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <svg
          className="absolute left-[50%] top-0 h-[64rem] w-[128rem] -translate-x-[50%] stroke-stone-200/60 [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)]"
        >
          <defs>
            <pattern
              id="hero-pattern"
              width={200}
              height={200}
              x="50%"
              y={-1}
              patternUnits="userSpaceOnUse"
            >
              <path d="M100 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" strokeWidth={0} fill="url(#hero-pattern)" />
        </svg>
      </div>

      {/* 2. Asosiy Kontent */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative pt-20 pb-24 sm:pt-32 sm:pb-40 lg:pt-48 lg:pb-56 text-center antialiased">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div 
            variants={itemVariants}
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-1.5 text-xs sm:text-sm font-bold text-green-700 ring-1 ring-inset ring-green-100"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Ekologik Toza Tanlov
          </motion.div>

          {/* Sarlavha - Responsive Text Sizes */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl font-black tracking-tight text-stone-950 sm:text-6xl lg:text-8xl max-w-5xl mx-auto leading-[1.05]"
          >
            Premium{" "}
            <span className="inline-block bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent italic px-2">
              Bambuk
            </span>{" "}
            Mahsulotlari <span className="inline-block transform hover:rotate-12 transition-transform duration-300">🌿</span>
          </motion.h1>

          {/* Tavsif - Max-width for readability */}
          <motion.p 
            variants={itemVariants}
            className="mt-8 text-base sm:text-lg lg:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed px-4"
          >
            Uy va bog‘ingiz uchun tabiat in'om etgan zamonaviy, chidamli va mutlaqo ekologik xavfsiz yechimlar. Sifat va tabiat uyg'unligi.
          </motion.p>

          {/* CTA Buttons - Full width on mobile */}
          <motion.div 
            variants={itemVariants}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-6"
          >
            <Link
              href="/products"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full text-base font-bold shadow-xl shadow-green-200/50 hover:bg-green-700 transition-all duration-300 hover:-translate-y-1 active:scale-95"
            >
              Katalogni ko‘rish
              <svg 
                className="w-5 h-5 transition-transform group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            
            <Link
              href="/about"
              className="w-full sm:w-auto inline-flex items-center justify-center text-base font-bold text-stone-700 hover:text-green-700 transition-colors py-4 px-8"
            >
              Biz haqimizda <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
      
      {/* 3. Vizual Gradient Fade */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
        <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36rem] sm:w-[72rem] -translate-x-1/2 bg-gradient-to-tr from-green-100 to-emerald-50 opacity-40"></div>
      </div>
    </section>
  );
}