import { useState } from "react";

export default function useCarrito() {
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem("carrito");
    return stored ? JSON.parse(stored) : [];
  });

  const saveToStorage = (items) => {
    localStorage.setItem("carrito", JSON.stringify(items));
  };

  const addItem = (item) => {
    setCart((prev) => {
      const updated = [...prev, item];
      saveToStorage(updated);
      return updated;
    });
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    saveToStorage(updated);
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("carrito");
  };

  return {
    cart,
    addItem,
    removeItem,
    clearCart,
  };
}
