export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

export async function getProducts(){
  try{
    const r = await fetch(`${API_BASE_URL}/products`);
    if(!r.ok) throw new Error("fallback");
    return await r.json();
  }catch{
    const m = await import("../data/products.json");
    return m.default;
  }
}

export async function getProductById(id){
  const all = await getProducts();
  return all.find(p => String(p.id) === String(id));
}
