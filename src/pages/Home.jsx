import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Home(){
  const [items, setItems] = useState([]);
  useEffect(()=>{ getProducts().then(setItems); },[]);

  return (
    <div>
      {/* hero */}
      <div className="bg-gradient-to-b from-amber-200 to-transparent">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg p-8 md:p-12 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Shop the latest</h1>
            <p className="text-gray-600">Electronics, computers, books, and more.</p>
          </div>
        </div>
      </div>

      {/* grid */}
      <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 -mt-8">
        {items.map(p => <ProductCard key={p.id} p={p}/>)}
      </div>
    </div>
  );
}
