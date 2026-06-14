"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

const products = [
  {
    id: "cloud-sneakers",
    name: "Cloud Sneakers",
    description: "Soft, lightweight sneakers built for everyday comfort.",
    price: 79,
    badge: "Best seller",
    color: "Sky blue",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
  },
  {
    id: "studio-jacket",
    name: "Studio Jacket",
    description: "A modern jacket with a tailored fit and breathable fabric.",
    price: 129,
    badge: "Limited stock",
    color: "Charcoal",
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop",
  },
  {
    id: "basic-hoodie",
    name: "Basic Hoodie",
    description: "A premium cotton hoodie with a cozy fleece interior.",
    price: 59,
    badge: "New arrival",
    color: "Stone",
    image: "https://images.unsplash.com/photo-1556821552-5f94e9a45e13?w=500&h=500&fit=crop",
  },
  {
    id: "weekend-bag",
    name: "Weekend Bag",
    description: "A durable carry-all with several quick-access pockets.",
    price: 98,
    badge: "Top rated",
    color: "Midnight",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
  },
];

type CartItem = {
  id: string;
  quantity: number;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const cartItems = useMemo(
    () =>
      products
        .filter((product) => cart.some((item) => item.id === product.id))
        .map((product) => ({
          product,
          quantity: cart.find((item) => item.id === product.id)?.quantity ?? 0,
        })),
    [cart]
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (productId: string) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === productId);
      if (existing) {
        return current.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { id: productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <div className="min-h-screen bg-green-50 text-green-950 dark:bg-green-950 dark:text-green-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-10 px-6 py-8 lg:px-10">
        <header className="flex flex-col gap-6 rounded-4xl border border-green-200 bg-white/95 p-6 shadow-xl shadow-green-200/50 backdrop-blur dark:border-green-700 dark:bg-green-900/80 dark:shadow-none lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-green-500 dark:text-green-400">
              Next Shop
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Simple products for modern living.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-green-600 dark:text-green-300">
              A polished storefront built with Next.js and Tailwind CSS, featuring a sample catalog, quick cart, and clean mobile-first layout.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-3xl bg-green-100 px-5 py-4 text-green-700 dark:bg-green-800 dark:text-green-100">
            <span className="text-lg font-semibold">Cart</span>
            <span className="rounded-full bg-green-900 px-3 py-1 text-sm text-white dark:bg-green-100 dark:text-green-950">
              {cartCount}
            </span>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
          <div className="space-y-6 rounded-4xl border border-green-200 bg-white/95 p-6 shadow-xl shadow-green-200/50 backdrop-blur dark:border-green-700 dark:bg-green-900/80">
            <div className="rounded-3xl bg-linear-to-br from-green-900 via-green-800 to-green-700 p-8 text-white shadow-2xl shadow-green-900/20">
              <p className="text-sm uppercase tracking-[0.35em] text-green-300">
                Featured product
              </p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                Cloud Sneakers
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-green-200">
                Lightweight sneakers designed for everyday movement — breathable, flexible, and made to feel like walking on clouds.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white/90">
                  Comfortable fit
                </span>
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white/90">
                  Minimal design
                </span>
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white/90">
                  Everyday style
                </span>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-green-200 bg-green-50 p-6 dark:border-green-700 dark:bg-green-950">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-500 dark:text-green-400">
                  Free shipping
                </p>
                <p className="mt-3 text-base leading-7 text-green-600 dark:text-green-300">
                  All orders ship free across the United States with fast delivery.
                </p>
              </div>
              <div className="rounded-3xl border border-green-200 bg-green-50 p-6 dark:border-green-700 dark:bg-green-950">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-500 dark:text-green-400">
                  Easy returns
                </p>
                <p className="mt-3 text-base leading-7 text-green-600 dark:text-green-300">
                  Return any item within 30 days if it doesn’t feel right — no questions asked.
                </p>
              </div>
            </div>
          </div>

          <aside className="rounded-4xl border border-green-200 bg-white/95 p-6 shadow-xl shadow-green-200/50 backdrop-blur dark:border-green-700 dark:bg-green-900/80">
            <p className="text-sm uppercase tracking-[0.35em] text-green-500 dark:text-green-400">
              Quick cart
            </p>
            <h2 className="mt-4 text-3xl font-semibold">Your order</h2>
            <div className="mt-6 space-y-4">
              {cartItems.length === 0 ? (
                <p className="rounded-3xl border border-dashed border-green-300 bg-green-50 p-6 text-green-600 dark:border-green-700 dark:bg-green-950 dark:text-green-300">
                  Your cart is empty. Add a product to see it here.
                </p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="rounded-3xl border border-green-200 bg-green-50 p-4 dark:border-green-700 dark:bg-green-950"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-green-900 dark:text-green-100">
                          {item.product.name}
                        </p>
                        <p className="mt-1 text-sm text-green-500 dark:text-green-400">
                          {item.quantity} × {formatCurrency(item.product.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-300">
                        <button
                          className="rounded-full border border-green-300 px-3 py-1 transition hover:bg-green-100 dark:border-green-700 dark:hover:bg-green-800"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="mt-6 rounded-3xl bg-green-100 p-5 text-green-900 dark:bg-green-950 dark:text-green-100">
              <p className="text-sm uppercase tracking-[0.35em] text-green-500 dark:text-green-400">
                Total
              </p>
              <p className="mt-3 text-3xl font-semibold">{formatCurrency(cartTotal)}</p>
              <button
                type="button"
                disabled={cartItems.length === 0}
                className="mt-6 inline-flex w-full items-center justify-center rounded-3xl bg-green-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-green-400 dark:bg-green-100 dark:text-green-950 dark:hover:bg-green-200"
              >
                Checkout
              </button>
            </div>
          </aside>
        </section>

        <section className="space-y-6 rounded-4xl border border-green-200 bg-white/95 p-6 shadow-xl shadow-green-200/50 backdrop-blur dark:border-green-700 dark:bg-green-900/80">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-green-500 dark:text-green-400">
                Explore products
              </p>
              <h2 className="mt-3 text-3xl font-semibold">Shop the collection</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-green-600 dark:text-green-400">
              Choose from a curated selection of everyday essentials designed for comfort, style, and durability.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-4xl border border-green-200 bg-green-50 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-green-700 dark:bg-green-950"
              >
                <div className="relative aspect-4/3 overflow-hidden rounded-3xl bg-linear-to-br from-green-900 via-green-700 to-green-500 p-4 text-white shadow-lg shadow-green-500/20">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-between rounded-3xl border border-white/15 p-4 bg-black/20 backdrop-blur-sm">
                    <div className="space-y-2">
                      <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/90 font-medium">
                        {product.badge}
                      </span>
                      <h3 className="text-xl font-semibold">{product.name}</h3>
                    </div>
                    <div className="text-right text-sm text-white/90">
                      {product.color}
                    </div>
                  </div>
                </div>
                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-base font-semibold text-green-900 dark:text-green-100">
                      {formatCurrency(product.price)}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-green-600 dark:text-green-400">
                      {product.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(product.id)}
                    className="inline-flex w-full items-center justify-center rounded-3xl bg-green-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-800 dark:bg-green-100 dark:text-green-950 dark:hover:bg-green-200"
                  >
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
