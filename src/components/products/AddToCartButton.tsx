"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { IProduct } from "@/models/Product";

export default function AddToCartButton({ product }: { product: IProduct }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={product.stock <= 0}
      className="w-full xs:w-auto inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-primary-dark disabled:bg-slate-300 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition cursor-pointer"
    >
      {added ? (
        <>
          <Check className="w-4 h-4" />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingBag className="w-4 h-4" />
          {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
        </>
      )}
    </button>
  );
}