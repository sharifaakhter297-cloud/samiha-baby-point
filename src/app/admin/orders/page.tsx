/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import { IOrder } from "@/models/Order";

const statuses: IOrder["status"][] = ["Pending", "Confirmed", "Delivered", "Cancelled"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders", { cache: "no-store" });
      const data = await res.json();
      if (data.success) setOrders(data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId: string, status: IOrder["status"]) => {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status } : o))
      );
    }
  };

  return (
    <Container className="py-6 xs:py-8 md:py-12">
      <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl xs:text-2xl md:text-3xl font-bold text-brand-text">
            Orders Management
          </h1>
          <p className="text-xs xs:text-sm text-brand-subtext mt-0.5">
            Live orders stored in MongoDB ({orders.length})
          </p>
        </div>

        <Link
          href="/admin/products"
          className="inline-flex items-center justify-center bg-brand-primary hover:bg-brand-primary-dark text-white text-xs xs:text-sm font-semibold px-4 py-2.5 rounded-xl transition"
        >
          + Add New Product
        </Link>
      </div>

      {loading ? (
        <div className="bg-brand-surface border border-brand-border rounded-2xl p-8 text-center text-sm text-brand-subtext">
          Loading orders from MongoDB...
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-brand-surface border border-brand-border rounded-2xl p-8 text-center text-sm text-brand-subtext">
          No orders found yet.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-brand-surface border border-brand-border rounded-2xl p-4 xs:p-5 shadow-xs space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-border pb-3">
                <div>
                  <h2 className="font-bold text-sm xs:text-base text-brand-text">
                    {order.customerName} •{" "}
                    <span className="text-brand-subtext font-medium">{order.phone}</span>
                  </h2>
                  <p className="text-xs text-brand-subtext mt-0.5">
                    {order.address}, {order.city}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-bold text-sm xs:text-base text-brand-primary">
                    ৳{order.totalAmount}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order._id!, e.target.value as IOrder["status"])
                    }
                    className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-brand-border bg-brand-bg text-brand-text"
                  >
                    {statuses.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-xs text-brand-text">
                {order.items.map((item, idx) => (
                  <span
                    key={`${order._id}-${idx}`}
                    className="bg-brand-muted px-2.5 py-1 rounded-lg"
                  >
                    {item.name} × {item.quantity} (৳{item.price})
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}