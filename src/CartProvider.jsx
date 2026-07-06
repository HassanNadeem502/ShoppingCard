import { createContext, useState } from "react";
import { useEffect } from "react";
export const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saveCard = JSON.parse(localStorage.getItem("hell"));
    return saveCard || [];
  });

  useEffect(() => {
    localStorage.setItem("hello", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
