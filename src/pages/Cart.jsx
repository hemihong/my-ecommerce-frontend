import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart(){
  const { items, remove, clear, subtotal } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-[2fr_1fr] gap-8">
      <div className="bg-white rounded-lg border p-4">
        <h2 className="text-xl font-semibold mb-4">Shopping Cart</h2>
        {items.length===0 && <div>Your cart is empty. <Link to="/" className="text-blue-600">Go shopping</Link></div>}
        <ul className="divide-y">
          {items.map(i=>(
            <li key={i.id} className="py-3 flex gap-4 items-center">
              <img src={i.image} className="w-20 h-20 object-contain"/>
              <div className="flex-1">
                <Link to={`/product/${i.id}`} className="font-medium hover:underline">{i.name}</Link>
                <div className="text-sm text-gray-500">Qty: {i.qty}</div>
              </div>
              <div className="font-semibold mr-4">$ {(i.price*i.qty).toFixed(2)}</div>
              <button onClick={()=>remove(i.id)} className="text-sm text-blue-600">Delete</button>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white rounded-lg border p-4 h-fit">
        <div className="mb-3">Subtotal ({items.length} items): <b>$ {subtotal.toFixed(2)}</b></div>
        <Link to="/checkout" className={`w-full inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm bg-amber-400 border-amber-500 ${items.length===0?'pointer-events-none opacity-50':''}`}>Proceed to Checkout</Link>
        <button onClick={clear} className="w-full inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm mt-2">Clear Cart</button>
      </div>
    </div>
  );
}
