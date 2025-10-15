import { useAuth } from "../context/AuthContext";

export default function Admin(){
  const { user } = useAuth();
  if(!user || user.role !== "ADMIN") return <div className="px-4 py-10 mx-auto max-w-7xl">Unauthorized</div>;
  return (
    <div className="grid gap-6 px-4 py-10 mx-auto max-w-7xl md:grid-cols-3">
      <div className="p-6 bg-white border rounded-lg">Manage Products</div>
      <div className="p-6 bg-white border rounded-lg">Manage Orders</div>
      <div className="p-6 bg-white border rounded-lg">Reports</div>
    </div>
  );
}
