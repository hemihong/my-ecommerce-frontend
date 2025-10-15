import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [err,setErr] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async e=>{
    e.preventDefault();
    const res = await login(email,password);
    if(res.ok) nav("/");
    else setErr(res.message || "Login failed");
  };

  return (
    <div className="max-w-md px-4 py-10 mx-auto">
      <form onSubmit={submit} className="p-6 space-y-4 bg-white border rounded-lg">
        <h1 className="text-xl font-semibold">Sign in</h1>
        {err && <div className="text-sm text-red-600">{err}</div>}
        <input className="w-full px-3 py-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
        <input className="w-full px-3 py-2 border rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/>
        <button className="inline-flex items-center justify-center w-full px-4 py-2 text-sm border rounded-md bg-amber-400 border-amber-500">Sign in</button>
        <div className="text-xs text-gray-600">Try admin@amazon.com / admin123 or user@amazon.com / user123</div>
      </form>
    </div>
  );
}
