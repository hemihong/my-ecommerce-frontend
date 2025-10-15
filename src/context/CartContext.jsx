import { createContext, useContext, useMemo, useState } from "react";

// Create the context
const CartContext = createContext();

// CartProvider component
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  // Add item to cart
  const add = (product, qty = 1) => {
    setItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
  };

  // Remove item from cart
  const remove = (id) => setItems((prev) => prev.filter((item) => item.id !== id));

  // Clear all items from cart
  const clear = () => setItems([]);

  // Calculate subtotal
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  // Provide context values
  return (
    <CartContext.Provider value={{ items, add, remove, clear, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to use the cart context
export const useCart = () => useContext(CartContext);

// Default export for the context
export default CartContext;