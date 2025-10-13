import { Link } from "react-router-dom";

export default function ProductCard({ p }){
  return (
    <div className="border rounded-lg p-3 bg-white hover:shadow transition">
      <a href={p.link} target="_blank" rel="noreferrer">
        <img src={p.image} alt={p.name} className="h-44 w-full object-contain mb-3"/>
      </a>
      <Link to={`/product/${p.id}`} className="font-medium line-clamp-2 hover:underline">{p.name}</Link>
      <div className="mt-2 font-semibold">$ {p.price.toFixed(2)}</div>
      <div className="text-xs text-gray-500 mb-3">⭐ {p.rating} • {p.category}</div>
      <Link to={`/product/${p.id}`} className="w-full inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm bg-amber-400 border-amber-500">
        View & Add
      </Link>
    </div>
  );
}
