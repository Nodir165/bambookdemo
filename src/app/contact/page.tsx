"use client";
import React from 'react';
import Navbar from "../../components/Navbar";
import { motion } from "framer-motion";
// Ikonkalarni qayta tekshirilgan ro'yxati
import { 
  Phone, 
  MessageCircle, 
  Send, 
  User, 
  Headset,
  Camera // Agar Instagram ishlamasa, muqobil sifatida
} from "lucide-react";

export default function ContactPage() {
  const team = [
    {
      name: "Sardor Ibragimov",
      phones: ["95 717 79 49", "93 535 79 49"],
      telegram: "@Ibragimov_C",
      role: "Asoschi / Menejer"
    },
    {
      name: "Ruslan",
      phones: ["94 295 62 02"],
      telegram: "@ruslan_1909",
      role: "Savdo bo'limi"
    }
  ];

  return (
    <div className="min-h-screen bg-white select-none">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        {/* --- Header --- */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 text-sm font-bold mb-6"
          >
            <Headset size={18} />
            <span>24/7 Aloqa</span>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black text-stone-900 mb-6 tracking-tight">
            Biz bilan bog'laning
          </h1>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Savollaringiz bormi? Mutaxassislarimiz sizga yordam berishga doim tayyor. 
            Telefon orqali bog'laning yoki ijtimoiy tarmoqlarda bizni kuzatib boring.
          </p>
        </div>

        {/* --- Team Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {team.map((person, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-[2.5rem] bg-stone-50 border border-stone-100 hover:bg-white hover:shadow-2xl hover:shadow-green-900/5 transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-200">
                  <User size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">{person.name}</h3>
                  <p className="text-green-600 font-medium text-sm uppercase tracking-widest">{person.role}</p>
                </div>
              </div>

              <div className="space-y-4">
                {person.phones.map((phone, i) => (
                  <a
                    key={i}
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-stone-100 text-stone-700 hover:border-green-500 hover:text-green-600 transition-all group/link"
                  >
                    <Phone size={20} className="text-stone-400 group-hover/link:text-green-500" />
                    <span className="font-mono text-lg font-semibold">{phone}</span>
                  </a>
                ))}

                <a
                  href={`https://t.me/${person.telegram.replace('@', '')}`}
                  target="_blank"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-sky-50 border border-sky-100 text-sky-700 hover:bg-sky-500 hover:text-white transition-all group/tg"
                >
                  <Send size={20} className="group-hover/tg:translate-x-1 transition-transform" />
                  <span className="font-semibold italic">Telegram: {person.telegram}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- Social Media Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Telegram Channel */}
          <motion.a
            whileHover={{ y: -5 }}
            href="https://t.me/bambokpro"
            target="_blank"
            className="flex items-center justify-between p-10 rounded-[3rem] bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-xl shadow-sky-200 group"
          >
            <div>
              <h4 className="text-3xl font-black mb-2">Telegram Kanal</h4>
              <p className="text-sky-100 font-medium">@bambokpro — Yangi mahsulotlar</p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
              <MessageCircle size={32} />
            </div>
          </motion.a>

          {/* Instagram Channel */}
          <motion.a
            whileHover={{ y: -5 }}
            href="#" // Instagram linkini bu yerga qo'ying
            target="_blank"
            className="flex items-center justify-between p-10 rounded-[3rem] bg-gradient-to-br from-pink-500 via-red-500 to-orange-500 text-white shadow-xl shadow-red-200 group"
          >
            <div>
              <h4 className="text-3xl font-black mb-2">Instagram</h4>
              <p className="text-pink-100 font-medium">Galereya va video sharhlar</p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
              {/* Instagram bo'lmasa Camera ishlatiladi */}
              {<Camera size={32} />}
            </div>
          </motion.a>
        </div>

        {/* --- Work Hours Info --- */}
        <div className="mt-16 text-center">
          <p className="text-stone-400 font-medium italic">
            * Dam olish kunlarisiz har kuni xizmat ko'rsatamiz. 
          </p>
        </div>
      </main>
    </div>
  );
}