import { useState } from 'react';
import { type Product } from '../types';

export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {...product, id: Date.now(),};
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateQuantity = (id: number, amount: number) => {
    setProducts((prev) =>
      prev.map((product) => {
        if (product.id === id) {
          const newQuantity = Math.max(0, product.quantity + amount);
          return { ...product, quantity: newQuantity };
        }
        return product;
      })
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  return { products, addProduct, updateQuantity, deleteProduct };
};