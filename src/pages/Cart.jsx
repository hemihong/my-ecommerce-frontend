import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart(){
  const { items, remove, clear, subtotal } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-[2fr_1fr] gap-8">
      <div className="p-4 bg-white border rounded-lg">
        <h2 className="mb-4 text-xl font-semibold">Shopping Cart</h2>
        {items.length===0 && <div>Your cart is empty. <Link to="/" className="text-blue-600">Go shopping</Link></div>}
        <ul className="divide-y">
          {items.map(i=>(
            <li key={i.id} className="flex items-center gap-4 py-3">
              <img src={i.image} className="object-contain w-20 h-20"/>
              <div className="flex-1">
                <Link to={`/product/${i.id}`} className="font-medium hover:underline">{i.name}</Link>
                <div className="text-sm text-gray-500">Qty: {i.qty}</div>
              </div>
              <div className="mr-4 font-semibold">$ {(i.price*i.qty).toFixed(2)}</div>
              <button onClick={()=>remove(i.id)} className="text-sm text-blue-600">Delete</button>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-4 bg-white border rounded-lg h-fit">
        <div className="mb-3">Subtotal ({items.length} items): <b>$ {subtotal.toFixed(2)}</b></div>
        <Link to="/checkout" className={`w-full inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm bg-amber-400 border-amber-500 ${items.length===0?'pointer-events-none opacity-50':''}`}>Proceed to Checkout</Link>
        <button onClick={clear} className="inline-flex items-center justify-center w-full px-4 py-2 mt-2 text-sm border rounded-md">Clear Cart</button>
      </div>
    </div>
  );
}
