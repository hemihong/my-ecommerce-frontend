import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [error, setError] = useState(null);
  const { add } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const product = await getProductById(id);
        setP(product);
      } catch (err) {
        console.error("Failed to fetch product:", err);
        setError("Failed to load product details. Please try again later.");
      }
    };

    fetchProduct();
  }, [id]);

  if (error)
    return (
      <div className="px-4 py-10 mx-auto text-center text-red-500 max-w-7xl">
        {error}
      </div>
    );

  if (!p)
    return (
      <div className="px-4 py-10 mx-auto text-center text-gray-500 max-w-7xl">
        Loading...
      </div>
    );

  // Fallback values for missing product data
  const {
    image = "https://via.placeholder.com/150",
    name = "Unknown Product",
    rating = 0,
    category = "Uncategorized",
    price = 0.0,
    description = "No description available.",
    link = "#",
  } = p || {};

  return (
    <div className="grid gap-10 px-4 py-10 mx-auto max-w-7xl md:grid-cols-2">
      <div className="flex items-center justify-center p-6 bg-white border rounded-lg shadow-md">
        <img
          src={image}
          alt={name}
          className="object-contain w-full max-h-96"
        />
      </div>

      <div className="flex flex-col justify-center">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">{name}</h1>
        <p className="mb-3 text-sm text-gray-500">
          ⭐ {rating} • {category}
        </p>
        <p className="mb-4 text-3xl font-bold text-blue-600">${price.toFixed(2)}</p>
        <p className="mb-6 leading-relaxed text-gray-700">{description}</p>
        <div className="flex gap-3">
          <button
            onClick={() => add(p, 1)}
            className="px-6 py-3 font-semibold text-white transition bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Add to Cart
          </button>
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 font-semibold text-gray-700 transition border border-gray-300 rounded-md hover:bg-gray-50"
          >
            View on Amazon
          </a>
        </div>
      </div>
    </div>
  );
}