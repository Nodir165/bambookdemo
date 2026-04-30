import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Container from "../components/Container";
import ProductCard from "../components/ProductCard";

// Namuna uchun mahsulotlar (Buni backend'dan olasiz)
const FEATURED_PRODUCTS = [
  { id: 1, name: "Bambukdan dekorativ savat", price: 125000, image: "https://images.unsplash.com/photo-1591084728795-1149fb3a28c2?q=80&w=800&auto=format&fit=crop" },
  { id: 2, name: "Ekologik tish cho'tkalari", price: 45000, image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=800&auto=format&fit=crop" },
  { id: 3, name: "Bambuk oshxona to'plami", price: 210000, image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=800&auto=format&fit=crop" },
  { id: 4, name: "Tabiiy bambuk stul", price: 850000, image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800&auto=format&fit=crop" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAF9]"> {/* Juda yumshoq, tabiiy fon rangi */}
      <Navbar />
      
      <Hero />

      {/* Mahsulotlar bo'limi */}
      <section className="py-24 sm:py-32">
        <Container>
          {/* Sarlavha qismi */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight mb-4">
                Eng ommabop mahsulotlar
              </h2>
              <p className="text-stone-500 text-lg">
                Mijozlarimiz tomonidan eng ko‘p tanlangan va ijobiy baholangan tabiiy bambukdan tayyorlangan buyumlar.
              </p>
            </div>
            <a 
              href="/products" 
              className="text-green-700 font-bold flex items-center gap-2 group border-b-2 border-transparent hover:border-green-600 pb-1 transition-all"
            >
              Barchasini ko‘rish
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Grid sistema */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Container>
      </section>

      {/* Minimalist Footer */}
      <footer className="py-12 border-t border-stone-100 bg-white">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xl">🌿</span>
              <span className="font-bold text-stone-800">Bambuk © 2026</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-stone-500">
              <a href="#" className="hover:text-green-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-green-600 transition-colors">Instagram</a>
              <a href="#" className="hover:text-green-600 transition-colors">Telegram</a>
            </div>
          </div>
        </Container>
      </footer>
    </main>
  );
}