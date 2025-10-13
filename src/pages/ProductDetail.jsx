import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail(){
  const { id } = useParams();
  const [p, setP] = useState(null);
  const { add } = useCart();

  useEffect(()=>{ getProductById(id).then(setP); },[id]);
  if(!p) return <div className="max-w-7xl mx-auto px-4 py-10">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
      <div className="bg-white p-6 rounded-lg border">
        <a href={p.link} target="_blank" rel="noreferrer">
          <img src={p.image} alt={p.name} className="h-96 w-full object-contain"/>
        </a>
      </div>
      <div>
        <h1 className="text-2xl font-semibold mb-2">{p.name}</h1>
        <div className="text-sm text-gray-500 mb-2">⭐ {p.rating} • {p.category}</div>
        <div className="text-3xl font-bold mb-4">$ {p.price.toFixed(2)}</div>
        <p className="mb-6 text-gray-700">{p.description}</p>
        <div className="flex gap-3">
          <button onClick={()=>add(p,1)} className="inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm bg-amber-400 border-amber-500">Add to Cart</button>
          <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm">View on Amazon</a>
        </div>
      </div>
    </div>
  );
}
