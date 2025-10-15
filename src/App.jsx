import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { useState } from "react";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <AuthProvider>
      <CartProvider>
        <div className="flex flex-col min-h-screen bg-gray-100">
          {/* ✅ Pass global handlers to Header */}
          <Header onSearch={setSearch} onCategorySelect={setCategory} />
          <main className="flex-1">
            <Routes>
              {/* ✅ Pass global state to Home for filtering */}
              <Route
                path="/"
                element={<Home search={search} category={category} />}
              />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
