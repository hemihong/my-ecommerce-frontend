import { createContext, useContext, useMemo, useState } from "react";
const Ctx = createContext();
export function CartProvider({children}){
  const [items, setItems] = useState([]);
  const add = (p, qty=1)=>{
    setItems(prev=>{
      const i = prev.find(x=>x.id===p.id);
      return i ? prev.map(x=> x.id===p.id ? {...x, qty:x.qty+qty} : x) : [...prev, {...p, qty}];
    });
  };
  const remove = id => setItems(prev => prev.filter(x=>x.id!==id));
  const clear = ()=> setItems([]);
  const subtotal = useMemo(()=> items.reduce((s,i)=> s + i.price*i.qty, 0), [items]);
  return <Ctx.Provider value={{items, add, remove, clear, subtotal}}>{children}</Ctx.Provider>;
}
export const useCart = ()=> useContext(Ctx);
