import { createContext, useEffect, useState } from "react";
import { getProducts } from "../data/productsApi";

export const ProductsContext = createContext();
export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [wishList, setWishList] = useState([]);
  const [cart, setCart] = useState([]);
  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
    });
  }, []);
  console.log(cart);
  const addToWishList = (product) => {
    setWishList((p) => {
      const exists = p.some((item) => item.id === product.id);
      if (exists) {
        return p.filter((item) => item.id !== product.id);
      } else {
        return [...p, product];
      }
    });
  };

  const addToCart = (product) => {
    console.log("Add clicked", product.id);
    setCart((p) => {
      const here = p.some((item) => item.id === product.id);
      if (here) {
        return p.map((item) => {
          if (item.id === product.id) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            return item;
          }
        });
      } else {
        return [...p, { ...product, quantity: 1 }];
      }
    });
  };

  return (
    <ProductsContext.Provider
      value={{ products, wishList, addToWishList, cart, setCart, addToCart }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
