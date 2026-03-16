import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, loading } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const deliveryCharge = subtotal >= 499 ? 0 : 40;

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Please login to view your cart</h2>
          <button onClick={() => navigate("/login")} className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-lg font-semibold">
            Login
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-4">Add some items to get started!</p>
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
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-gray-500 hover:text-gray-900 mb-4">
          <ArrowLeft size={20} /> Back
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Cart ({items.length} items)</h1>

        <div className="md:flex gap-6">
          <div className="flex-1 space-y-3">
            {items.map((item) => (
              <div key={item.product_id} className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm">
                <span className="text-4xl">{item.image}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">{item.name}</h3>
                  <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-bold text-gray-900">&#8377;{item.price}</span>
                    {item.original_price && item.original_price > item.price && (
                      <span className="text-xs text-gray-400 line-through">&#8377;{item.original_price}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center border border-gray-200 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                      className="p-1.5 hover:bg-gray-50"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                      className="p-1.5 hover:bg-gray-50"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button onClick={() => removeItem(item.product_id)} className="text-red-400 hover:text-red-600 p-1">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="text-right min-w-16">
                  <span className="font-bold text-gray-900">&#8377;{item.price * item.quantity}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="md:w-80 mt-6 md:mt-0">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-20">
              <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">&#8377;{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Delivery</span>
                  <span className={`font-medium ${deliveryCharge === 0 ? "text-emerald-600" : ""}`}>
                    {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                  </span>
                </div>
                {deliveryCharge > 0 && (
                  <p className="text-xs text-emerald-600">Add &#8377;{(499 - subtotal).toFixed(0)} more for free delivery</p>
                )}
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-gray-900">&#8377;{(subtotal + deliveryCharge).toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-3 rounded-xl mt-4 transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
