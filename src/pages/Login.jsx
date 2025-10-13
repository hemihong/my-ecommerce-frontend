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
    <div className="max-w-md mx-auto px-4 py-10">
      <form onSubmit={submit} className="bg-white border rounded-lg p-6 space-y-4">
        <h1 className="text-xl font-semibold">Sign in</h1>
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <input className="w-full border rounded px-3 py-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
        <input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/>
        <button className="w-full inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm bg-amber-400 border-amber-500">Sign in</button>
        <div className="text-xs text-gray-600">Try admin@amazon.com / admin123 or user@amazon.com / user123</div>
      </form>
    </div>
  );
}
