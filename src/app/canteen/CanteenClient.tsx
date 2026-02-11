"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type FoodItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  imageUrl: string | null;
  available: boolean;
};

export default function CanteenClient() {
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/canteen")
      .then((res) => res.json())
      .then((data) => {
        setItems(Array.isArray(data) ? data : []);
        setError(null);
      })
      .catch(() => setError("Could not load menu."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-stone-200/80 bg-white shadow-sm">
        <p className="text-stone-500">Loading menu…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50/80 p-8 text-red-800">
        {error}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white/80 p-12 text-center shadow-sm">
        <div className="relative mb-6 h-32 w-32 overflow-hidden rounded-2xl shadow-inner">
          <Image
            src="/images/hero-thali.png"
            alt=""
            fill
            className="object-cover opacity-90"
            sizes="128px"
          />
        </div>
        <h2 className="font-display text-xl font-semibold text-stone-800">No items yet</h2>
        <p className="mt-2 max-w-sm text-stone-600">
          The canteen menu will appear here once the mess adds items. Check back soon!
        </p>
      </div>
    );
  }

  const byCategory = items.reduce<Record<string, FoodItem[]>>((acc, item) => {
    const cat = item.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  const categories = Object.keys(byCategory).sort();

  return (
    <div className="space-y-12">
      {categories.map((category) => (
        <div key={category}>
          <h2 className="mb-5 font-display text-xl font-semibold capitalize text-stone-800">
            {category}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {byCategory[category].map((item) => (
              <div
                key={item.id}
                className="flex overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition hover:shadow-md"
              >
                {item.imageUrl ? (
                  <div className="relative h-32 w-32 shrink-0 bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-l-2xl bg-amber-100/80 text-4xl">
                    🍽
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-display font-semibold text-stone-900">{item.name}</h3>
                    {item.description && (
                      <p className="mt-0.5 line-clamp-2 text-sm text-stone-600">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <p className="mt-2 font-semibold text-[#c41e3a]">₹ {item.price.toFixed(0)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
