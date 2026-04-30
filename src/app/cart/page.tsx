"use client";
import { useCart } from "../../context/CartContext";
import Navbar from "../../components/Navbar";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  // TO'G'IRLANDI: acc va item uchun : any tipi berildi
  const subtotal = cart.reduce((acc: any, item: any) => acc + (item.price * (item.quantity || 1)), 0);
  const delivery = subtotal > 500000 || subtotal === 0 ? 0 : 30000;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen bg-stone-50/50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-white rounded-2xl shadow-sm">
            <ShoppingBag className="text-green-600" size={28} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight">
            Sizning savatchangiz
          </h1>
        </div>

        {cart.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 bg-white rounded-[3rem] border border-dashed border-stone-200 text-center"
          >
            <div className="text-7xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold text-stone-800 mb-2">Savatchangiz bo'sh</h2>
            <p className="text-stone-500 mb-8">Hali hech narsa tanlamadingiz</p>
            <Link href="/products" className="bg-green-600 text-white px-10 py-4 rounded-full font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100">
              Xarid qilishni boshlash
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Mahsulotlar ro'yxati */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence mode="popLayout">
                {cart.map((item: any) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    className="bg-white p-4 sm:p-6 rounded-[2.5rem] border border-stone-100 shadow-sm flex items-center gap-6"
                  >
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-24 h-24 object-cover rounded-2xl bg-stone-50" 
                    />

                    <div className="flex-1">
                      <h3 className="font-bold text-stone-800">{item.name}</h3>
                      <p className="text-green-600 font-bold text-sm mb-4">
                        {item.price.toLocaleString()} UZS
                      </p>
                      
                      <div className="flex items-center gap-4">
                        <div className="flex items-center bg-stone-100 rounded-full p-1">
                          <button 
                            onClick={() => updateQuantity(item.id, Math.max(1, (item.quantity || 1) - 1))}
                            className="p-1.5 hover:bg-white rounded-full transition-all"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center font-bold text-sm">{item.quantity || 1}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                            className="p-1.5 hover:bg-white rounded-full transition-all"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-stone-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-xl transition-all"
                          title="O'chirish"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>

                    <div className="hidden sm:block text-right">
                      <p className="text-lg font-black text-stone-900">
                        {(item.price * (item.quantity || 1)).toLocaleString()} UZS
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Xulosa Sidebar */}
            <aside className="bg-white rounded-[2.5rem] p-8 border border-stone-100 shadow-xl h-fit lg:sticky lg:top-28">
              <h2 className="text-xl font-bold mb-6 italic">Buyurtma tafsiloti</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-stone-500">
                  <span>Mahsulotlar</span>
                  <span>{subtotal.toLocaleString()} UZS</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Yetkazib berish</span>
                  <span>{delivery === 0 ? "Bepul" : `${delivery.toLocaleString()} UZS`}</span>
                </div>
                <div className="h-px bg-stone-100 my-4" />
                <div className="flex justify-between text-2xl font-black text-stone-900">
                  <span>Jami:</span>
                  <span className="text-green-600">{total.toLocaleString()} UZS</span>
                </div>
              </div>

              <button className="w-full bg-stone-900 text-white py-5 rounded-2xl font-bold hover:bg-green-600 transition-all flex items-center justify-center gap-2 group">
                Rasmiylashtirish
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}