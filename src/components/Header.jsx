import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Header(){
  const { items } = useCart();
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <header className="sticky top-0 z-40">
      {/* top bar */}
      <div className="bg-[#131921] text-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-4 py-3">
          <Link to="/" className="text-2xl font-semibold tracking-wide">amazon</Link>

          {/* search */}
          <div className="flex-1 flex">
            <input className="w-full rounded-l-md px-3 py-2 text-black" placeholder="Search Amazon"/>
            <button className="bg-amber-400 text-black px-4 rounded-r-md">Search</button>
          </div>

          {/* account + cart */}
          <div className="flex items-center gap-6 text-sm">
            {user ? (
              <button onClick={()=>{logout(); nav("/");}} className="hover:underline">
                Hello, {user.email.split("@")[0]} (Sign out)
              </button>
            ) : (
              <NavLink to="/login" className="hover:underline">Hello, sign in</NavLink>
            )}
            <NavLink to="/cart" className="relative">
              Cart
              {items.length>0 && (
                <span className="absolute -top-2 -right-3 bg-amber-400 text-black text-xs w-5 h-5 rounded-full grid place-items-center">
                  {items.length}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </div>

      {/* sub bar */}
      <div className="bg-[#232f3e] text-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2 text-sm flex gap-4">
          <button className="hover:underline">All</button>
          <button className="hover:underline">Deals</button>
          <button className="hover:underline">Electronics</button>
          <button className="hover:underline">Computers</button>
          <button className="hover:underline">Books</button>
        </div>
      </div>
    </header>
  );
}
