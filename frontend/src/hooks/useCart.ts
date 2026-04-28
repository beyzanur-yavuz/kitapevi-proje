import { useState } from 'react';
import type { Book, CartItem } from '../types/book';

/**
 * useCart — sepet state'ini ve işlemlerini yönetir.
 * Shop component'i yalnızca UI ile ilgilenir; iş mantığı burada.
 */
export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  /** Kitabı sepete ekler veya mevcut adedini 1 artırır */
  const addToCart = (book: Book) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === book.id);
      if (existing) {
        return prev.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  /** Kitabın adedini 1 azaltır; 1'den düşerse sepetten kaldırır */
  const removeFromCart = (bookId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === bookId);
      if (existing && existing.quantity > 1) {
        return prev.map((item) =>
          item.id === bookId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prev.filter((item) => item.id !== bookId);
    });
  };

  /** Kitabı miktarından bağımsız olarak sepetten tamamen kaldırır */
  const deleteFromCart = (bookId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== bookId));
  };

  /** Sepeti tamamen temizler */
  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cart,
    addToCart,
    removeFromCart,
    deleteFromCart,
    clearCart,
    cartTotal,
    cartItemCount,
  };
}
