"use client";
import Navbar from "../../components/Navbar";
import { motion } from "framer-motion";
import { MapPin, CreditCard, Leaf, ShieldCheck, Truck, ExternalLink } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Leaf className="text-green-600" />,
      title: "100% Tabiiy",
      desc: "Barcha mahsulotlarimiz mutlaqo tabiiy bambukdan tayyorlangan."
    },
    {
      icon: <ShieldCheck className="text-green-600" />,
      title: "Yuqori Sifat",
      desc: "Har bir detal uzoq yillik xizmat va chidamlilik uchun sinovdan o'tgan."
    },
    {
      icon: <Truck className="text-green-600" />,
      title: "Tezkor Yetkazib Berish",
      desc: "O'zbekiston bo'ylab xavfsiz va tezkor yetkazib berish xizmati."
    }
  ];

  return (
    <div className="min-h-screen bg-white select-none">
      <Navbar />

      {/* --- 1. Hero Section --- */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-black uppercase tracking-widest mb-6">
              Bizning Hikoyamiz
            </span>
            <h1 className="text-4xl sm:text-6xl font-black text-stone-900 tracking-tight leading-tight mb-8">
              Tabiat va Sifatning <br />
              <span className="text-green-600 italic">Mukammal Uyg'unligi</span>
            </h1>
            <p className="text-lg sm:text-xl text-stone-600 leading-relaxed">
              Biz bambuk mahsulotlarini shunchaki sotmaymiz — biz sizning xonadoningizga 
              tabiat nafasini va zamonaviy ekologik turmush tarzini olib kiramiz. 
              Maqsadimiz — ekologik toza mahsulotlar orqali dunyoni yashilroq qilish.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-green-50/50 -skew-x-12 translate-x-20 hidden lg:block" />
      </section>

      {/* --- 2. Xususiyatlar --- */}
      <section className="py-20 max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-[2.5rem] bg-stone-50 border border-stone-100 hover:bg-white hover:shadow-xl transition-all duration-500"
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 text-2xl">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">{f.title}</h3>
              <p className="text-stone-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- 3. Manzil, Geolokatsiya va To'lov --- */}
      <section className="py-20 bg-stone-900 text-white rounded-t-[3rem] sm:rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Manzil va Xarita Blok */}
            <div className="space-y-10">
              <div className="space-y-6">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Biz bilan bog'lanish</h2>
                
                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-white/10 rounded-2xl shrink-0">
                    <MapPin className="text-green-400" size={28} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1 italic text-green-400">Do'konimiz manzili:</h4>
                    <p className="text-xl text-stone-300">Gumbaz Bozori, C5-do'kon</p>
                    <p className="text-stone-500 mt-2">Haftada 7 kun, 09:00 - 19:00</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="p-4 bg-white/10 rounded-2xl text-green-400 font-bold shrink-0 italic">@</div>
                  <div>
                    <h4 className="text-lg font-bold mb-1 italic text-green-400">Aloqa:</h4>
                    <p className="text-xl text-stone-300">+998 (93) 535-79-49</p>
                  </div>
                </div>
              </div>

              {/* Geolokatsiya (Interactive Map) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative w-full h-[350px] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2998.9238380126584!2d69.21528657657962!3d41.26698697131557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8a506161491d%3A0x6b8b0e77d2a7596a!2zR3VtYmF6IGJvem9yaSwgVGFzaGtlbnQsIFV6YmVraXN0YW4!5e0!3m2!1suz!2s!4v1714480000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }}
                  allowFullScreen={true} // TO'G'IRLANDI: string o'rniga boolean berildi
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="transition-all duration-700 group-hover:filter-none"
                ></iframe>
                
                <div className="absolute bottom-6 right-6">
                  <a 
                    href="https://maps.app.goo.gl/3J66p7S8V6P6V6P6" // Google Maps havolasini tekshirib ko'ring
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-500 text-white px-5 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-xl transition-all active:scale-95"
                  >
                    <ExternalLink size={18} />
                    Xaritada ko'rish
                  </a>
                </div>
              </motion.div>
            </div>

            {/* To'lov Karta Dizayni */}
            <div className="space-y-8 lg:pt-16">
              <h3 className="text-2xl font-bold text-stone-400 italic">To'lov ma'lumotlari</h3>
              <motion.div 
                whileHover={{ scale: 1.02, rotate: -1 }}
                className="relative p-8 sm:p-12 rounded-[3.5rem] bg-gradient-to-br from-stone-800 via-stone-900 to-black border border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-20">
                    <CreditCard size={48} className="text-green-500" />
                    <div className="text-right">
                      <span className="text-[10px] font-black tracking-[0.4em] uppercase opacity-40 block">Bambuk Premium</span>
                      <span className="text-xs font-bold text-green-500/80">HUMO</span>
                    </div>
                  </div>
                  
                  <div className="space-y-8">
                    <p className="text-2xl sm:text-3xl font-mono tracking-[0.25em] text-white/90">
                      9860 6004 1553 2727
                    </p>
                    
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-1">Card Holder</p>
                        <p className="text-xl font-bold tracking-tight">IBRAGIMOV SARDOR</p>
                      </div>
                      <div className="w-14 h-10 bg-gradient-to-tr from-orange-400/20 to-yellow-400/10 rounded-lg border border-white/5 shadow-inner" />
                    </div>
                  </div>
                </div>
                {/* Visual Effects */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-green-500/5 rounded-full blur-[80px]" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]" />
              </motion.div>
              
              <div className="p-6 rounded-3xl bg-white/5 border border-white/5">
                <p className="text-stone-400 text-sm leading-relaxed">
                  * To&apos;lovlarni amalga oshirgandan so&apos;ng, iltimos, chekni operatorimizga yuboring. 
                  Bu buyurtmangizni tezroq rasmiylashtirishga yordam beradi.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- 4. Call to Action --- */}
      <section className="py-24 text-center">
        <h2 className="text-3xl sm:text-4xl font-black text-stone-900 mb-8">Uyingizga tabiatni taklif qiling</h2>
        <a 
          href="/products" 
          className="bg-green-600 text-white px-12 py-5 rounded-full font-black text-lg hover:bg-green-700 transition-all shadow-2xl shadow-green-200 active:scale-95 inline-block"
        >
          Hoziroq xarid qilish
        </a>
      </section>
    </div>
  );
}