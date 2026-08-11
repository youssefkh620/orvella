import { createContext, useEffect, useState } from "react";
import { getProducts } from "../data/productsApi";

export const ProductsContext = createContext();
export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [wishList, setWishList] = useState([]);
  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
    });
    console.log(wishList);
  }, [wishList]);
  const addToWishList = (product) => {
    setWishList((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  return (
    <ProductsContext.Provider value={{ products, wishList, addToWishList }}>
      {children}
    </ProductsContext.Provider>
  );
}
