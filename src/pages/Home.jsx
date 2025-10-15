import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import HeroCarousel from "../components/HeroCarousel";

export default function Home() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    getProducts().then(setItems);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ===== Hero Section ===== */}
      <section className="relative py-20 text-center bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-3xl mx-auto fade-in">
          <h1 className="text-5xl font-extrabold leading-tight text-gray-900">
            Shop Smarter, <span className="text-blue-600">Live Better</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Discover premium electronics, books, fashion, and more — all in one place.
          </p>
          <div className="mt-8">
            <button className="px-8 py-3 text-sm font-medium text-white transition bg-blue-600 rounded-full hover:bg-blue-700">
              Start Shopping
            </button>
          </div>
        </div>
      </section>

      {/* ===== Featured Products ===== */}
      <section className="px-6 py-12 mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <a href="#" className="text-sm font-medium text-blue-600 hover:underline">
            View all
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* ===== Call to Action ===== */}
      <section className="py-16 mt-12 text-center text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-t-3xl">
        <h2 className="mb-3 text-3xl font-bold">Join Amazin+ Community</h2>
        <p className="mb-6 text-blue-100">
          Get exclusive discounts, faster checkout, and personalized recommendations.
        </p>
        <button className="px-6 py-3 font-semibold text-blue-600 transition bg-white rounded-full hover:bg-blue-50">
          Create a Free Account
        </button>
      </section>
    </div>
  );
}
