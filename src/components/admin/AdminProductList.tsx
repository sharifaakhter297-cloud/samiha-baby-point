/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { IProduct } from "@/models/Product";

export default function AdminProductList({ refreshKey }: { refreshKey: number }) {
  const [products, setProducts] = useState<IProduct[]>([]);

  const fetchProducts = async () => {
    const res = await fetch("/api/products", { cache: "no-store" });
    const data = await res.json();
    if (data.success) setProducts(data.data);
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshKey]);

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p._id !== id));
    }
  };

  return (
    <div className="mt-8 bg-brand-surface border border-brand-border rounded-3xl p-4 xs:p-6 shadow-xs">
      <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 mb-4">
        <h2 className="text-lg font-bold text-brand-text">
          Stored Products ({products.length})
        </h2>
        <Link
          href="/admin/orders"
          className="text-xs xs:text-sm font-semibold text-brand-primary hover:underline"
        >
          View Orders →
        </Link>
      </div>

      <div className="divide-y divide-brand-border">
        {products.map((item) => (
          <div
            key={item._id}
            className="py-3 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-xl object-cover bg-brand-muted shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-brand-text truncate">
                  {item.name}
                </p>
                <p className="text-xs text-brand-subtext">
                  {item.category} • ৳{item.discountPrice ?? item.price} • Stock: {item.stock}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleDelete(item._id!)}
              aria-label="Delete product"
              className="p-2 text-brand-subtext hover:text-red-600 rounded-lg hover:bg-red-50 transition cursor-pointer shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}