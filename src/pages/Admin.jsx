import { useAuth } from "../context/AuthContext";

export default function Admin(){
  const { user } = useAuth();
  if(!user || user.role !== "ADMIN") return <div className="max-w-7xl mx-auto px-4 py-10">Unauthorized</div>;
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
      <div className="bg-white border rounded-lg p-6">Manage Products</div>
      <div className="bg-white border rounded-lg p-6">Manage Orders</div>
      <div className="bg-white border rounded-lg p-6">Reports</div>
    </div>
  );
}
