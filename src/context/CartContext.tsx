"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext<any>(null);

export function CartProvider({ children }: any) {
  const [cart, setCart] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);

  // LocalStorage dan ma'lumotlarni yuklash
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const savedWish = localStorage.getItem("wish");

    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Savatchani yuklashda xato:", e);
      }
    }
    if (savedWish) {
      try {
        setWishlist(JSON.parse(savedWish));
      } catch (e) {
        console.error("Wishlistni yuklashda xato:", e);
      }
    }
  }, []);

  // Ma'lumotlar o'zgarganda LocalStorage ga saqlash
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wish", JSON.stringify(wishlist));
  }, [cart, wishlist]);

  // Savatchaga qo'shish (Agar bor bo'lsa miqdorini oshiradi)
  const addToCart = (product: any) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // --- BU YERDA YANGI FUNKSIYALAR QO'SHILDI ---

  // Savatchadan o'chirish
  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  // Miqdorni yangilash (+ yoki - tugmalari uchun)
  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return; // 1 tadan kamayib ketmasligi uchun
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // --- ------------------------------------ ---

  const toggleWishlist = (product: any) => {
    const exist = wishlist.find((p) => p.id === product.id);
    if (exist) {
      setWishlist(wishlist.filter((p) => p.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <CartContext.Provider
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, // Providerga qo'shildi
        updateQuantity, // Providerga qo'shildi
        wishlist, 
        toggleWishlist 
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);