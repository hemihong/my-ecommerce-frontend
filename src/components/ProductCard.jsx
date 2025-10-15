import { useContext } from "react";
import CartContext from "../context/CartContext";
import { Star } from "lucide-react";

export default function ProductCard({ p }) {
  const { addToCart } = useContext(CartContext);

  // Fallback values for missing product data
  const {
    image = "https://via.placeholder.com/150", // Placeholder image
    name = "Unknown Product",
    rating = 0,
    category = "Uncategorized",
    price = 0.0,
  } = p || {};

  return (
    <div className="overflow-hidden transition transform bg-white shadow-md rounded-2xl hover:shadow-lg hover:-translate-y-1">
      <div className="relative flex items-center justify-center w-full h-56 bg-gray-100">
        <img
          src={image}
          alt={name}
          className="object-contain w-full h-full p-4 transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="px-5 py-4 flex flex-col justify-between h-[200px]">
        {/* Product Info */}
        <div>
          <h3 className="text-base font-semibold text-blue-700 cursor-pointer hover:underline line-clamp-2">
            {name}
          </h3>
          <div className="flex items-center mt-1 text-sm text-gray-600">
            <Star className="w-4 h-4 mr-1 text-yellow-400" />
            <span>{rating}</span>
            <span className="mx-1">•</span>
            <span>{category}</span>
          </div>
          <p className="mt-2 text-lg font-semibold text-gray-900">${price.toFixed(2)}</p>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => addToCart(p)}
          className="w-full py-2 mt-3 font-medium text-white transition-all duration-200 bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700 hover:shadow-md"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}