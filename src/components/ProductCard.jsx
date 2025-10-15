import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProductCard({ p }) {
  return (
    <div className="p-4 transition-all bg-white border border-gray-100 rounded-2xl hover:-translate-y-1 hover:shadow-lg">
  <img src={p.image} alt={p.name} className="object-contain w-full h-48 mb-3" />
  <Link
    to={`/product/${p.id}`}
    className="block font-semibold text-gray-900 transition hover:text-primary line-clamp-2"
  >
    {p.name}
  </Link>
  <div className="mt-1 text-sm text-gray-500">⭐ {p.rating} • {p.category}</div>
  <div className="mt-2 text-lg font-bold text-gray-800">${p.price.toFixed(2)}</div>
  <Link
    to={`/product/${p.id}`}
    className="py-2 mt-3 font-medium text-center text-white transition rounded-md bg-primary hover:bg-blue-700"
  >
    Add to Cart
  </Link>
</div>
  );
}
