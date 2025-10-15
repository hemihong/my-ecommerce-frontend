import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Header({ onSearch, onCategorySelect }) {
  const { items } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 shadow-sm bg-white/90 backdrop-blur-md">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3 mx-auto max-w-7xl">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-tight text-blue-600 transition hover:opacity-80"
        >
          amazin<span className="text-gray-900">+</span>
        </Link>

        {/* Search bar */}
        <div className="flex-1 hidden mx-6 md:flex">
          <input
            onChange={(e) => onSearch?.(e.target.value)}
            className="w-full px-4 py-2 text-gray-700 border border-gray-300 rounded-l-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search for products, brands, and more..."
          />
          <button className="px-4 text-white transition bg-blue-600 rounded-r-full hover:bg-blue-700">
            <Search size={18} />
          </button>
        </div>

        {/* User & Cart */}
        <div className="flex items-center gap-6 text-sm text-gray-700">
          {user ? (
            <button
              onClick={logout}
              className="flex items-center gap-1 transition hover:text-blue-600"
            >
              <User size={18} />
              <span>{user.email.split("@")[0]}</span>
            </button>
          ) : (
            <NavLink to="/login" className="flex items-center gap-1 transition hover:text-blue-600">
              <User size={18} />
              <span>Sign In</span>
            </NavLink>
          )}

          <NavLink to="/cart" className="relative transition hover:text-blue-600">
            <ShoppingCart size={22} />
            {items.length > 0 && (
              <span className="absolute grid w-5 h-5 text-xs font-semibold text-white bg-blue-600 rounded-full -top-2 -right-2 place-items-center">
                {items.length}
              </span>
            )}
          </NavLink>
        </div>
      </div>

      {/* Category Bar */}
      <nav className="border-t border-gray-200 bg-gradient-to-r from-blue-50 to-white">
        <div className="flex justify-center gap-8 py-2 mx-auto text-sm font-medium text-gray-700 max-w-7xl">
          {["All", "Deals", "Tech", "Fashion", "Books", "Home"].map((c) => (
            <button
              key={c}
              onClick={() => onCategorySelect?.(c)}
              className="transition-colors duration-200 hover:text-blue-600"
            >
              {c}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
