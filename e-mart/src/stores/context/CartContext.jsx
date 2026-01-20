import { createContext, useState, useContext,useEffect } from "react";

const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(()=>{
    const localData=localStorage.getItem("e-mart");
    return localData?JSON.parse(localData):[];
  });
  useEffect(()=>{
    localStorage.setItem("e-mart",JSON.stringify(cartItems));
  }, [cartItems]);
  const addToCart = (item) => {
    console.log("Adding to cart:", item);
    setCartItems([...cartItems, item]);
  };
  const removeFromCart = (item) => {
    setCartItems(cartItems.filter((apple) => apple.id!== item.id));
  };
  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
export const useCart = () => {
  return useContext(CartContext);
};
