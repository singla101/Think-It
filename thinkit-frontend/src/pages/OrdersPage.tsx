import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, Order } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { Package, Clock, ChevronRight } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  placed: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  out_for_delivery: "bg-purple-100 text-purple-700",
  delivered: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    api.getOrders().then(setOrders).catch(console.error).finally(() => setLoading(false));
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Package size={64} className="text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h2>
          <p className="text-gray-500 mb-4">Start shopping to see your orders here!</p>
          <button onClick={() => navigate("/")} className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-lg font-semibold">
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-sm text-gray-500">Order #{order.id}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock size={14} className="text-gray-400" />
                    <span className="text-xs text-gray-400">
                      {new Date(order.created_at).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
                      })}
                    </span>
                  </div>
                </div>
                <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                  {order.status.replace(/_/g, " ")}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-3 overflow-x-auto">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-1 bg-gray-50 rounded-lg px-2 py-1 text-sm whitespace-nowrap">
                    <span>{item.product_image}</span>
                    <span className="text-gray-600">{item.product_name} x{item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="text-sm">
                  <span className="text-gray-500">Total: </span>
                  <span className="font-bold text-gray-900">&#8377;{order.total.toFixed(2)}</span>
                  {order.discount > 0 && (
                    <span className="text-emerald-600 ml-2 text-xs">Saved &#8377;{order.discount.toFixed(2)}</span>
                  )}
                </div>
                <button className="text-yellow-600 hover:text-yellow-700 flex items-center gap-1 text-sm font-medium">
                  Details <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
