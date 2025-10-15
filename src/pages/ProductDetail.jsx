import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail(){
  const { id } = useParams();
  const [p, setP] = useState(null);
  const { add } = useCart();

  useEffect(()=>{ getProductById(id).then(setP); },[id]);
  if(!p) return <div className="px-4 py-10 mx-auto max-w-7xl">Loading...</div>;

  return (
    <div className="grid gap-8 px-4 py-10 mx-auto max-w-7xl md:grid-cols-2">
      <div className="p-6 bg-white border rounded-lg">
        <a href={p.link} target="_blank" rel="noreferrer">
          <img src={p.image} alt={p.name} className="object-contain w-full h-96"/>
        </a>
      </div>
      <div>
        <h1 className="mb-2 text-2xl font-semibold">{p.name}</h1>
        <div className="mb-2 text-sm text-gray-500">⭐ {p.rating} • {p.category}</div>
        <div className="mb-4 text-3xl font-bold">$ {p.price.toFixed(2)}</div>
        <p className="mb-6 text-gray-700">{p.description}</p>
        <div className="flex gap-3">
          <button onClick={()=>add(p,1)} className="inline-flex items-center justify-center px-4 py-2 text-sm border rounded-md bg-amber-400 border-amber-500">Add to Cart</button>
          <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-4 py-2 text-sm border rounded-md">View on Amazon</a>
        </div>
      </div>
    </div>
  );
}
