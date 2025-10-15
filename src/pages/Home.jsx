import { useEffect, useRef, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import HeroCarousel from "../components/HeroCarousel";

export default function Home({ search = "", category = "All" }) {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const featuredRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
        setFiltered(data);
      } catch (err) {
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      filterProducts();
    }, 250); // Debounce filter
    return () => clearTimeout(timer);
  }, [category, search, products]);

  const filterProducts = () => {
    let result = products;

    if (category !== "All") {
      result = result.filter((p) =>
        p.category.toLowerCase().includes(category.toLowerCase())
      );
    }

    if (search.trim() !== "") {
      const query = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    setFiltered(result);
  };

  const handleStartShopping = () =>
    featuredRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-gray-50">
      <HeroCarousel onStartShopping={handleStartShopping} />

      <section ref={featuredRef} className="px-6 py-12 mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <button className="text-blue-600 hover:underline">View All</button>
        </div>

        {loading ? (
          <div className="py-10 text-center text-gray-500">Loading...</div>
        ) : error ? (
          <div className="py-10 text-center text-red-500">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="py-10 text-center text-gray-500">
            No products found for "<b>{search}</b>"
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {filtered.slice(0, 8).map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}