import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext();

export function AuthProvider({children}){
  const [user, setUser] = useState(()=> JSON.parse(localStorage.getItem("user")) || null);
  useEffect(()=>{ localStorage.setItem("user", JSON.stringify(user)); },[user]);

  async function login(email, password){
    if(email==="admin@amazon.com" && password==="admin123"){ setUser({email, role:"ADMIN"}); return {ok:true}; }
    if(email==="user@amazon.com" && password==="user123"){ setUser({email, role:"USER"}); return {ok:true}; }
    return {ok:false, message:"Invalid credentials"};
  }
  function logout(){ setUser(null); }

  return <Ctx.Provider value={{user, login, logout}}>{children}</Ctx.Provider>;
}
export const useAuth = ()=> useContext(Ctx);
