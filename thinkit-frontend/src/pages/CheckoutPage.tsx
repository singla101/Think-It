import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { ArrowLeft, Tag, CheckCircle, MapPin, CreditCard } from "lucide-react";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState(user?.address || "");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [promoCode, setPromoCode] = useState("");
  const [promoResult, setPromoResult] = useState<{ discount_amount: number; description: string } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [placing, setPlacing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState<{ order_id: number; total: number } | null>(null);

  const deliveryCharge = subtotal >= 499 ? 0 : 40;
  const discount = promoResult?.discount_amount || 0;
  const total = subtotal - discount + deliveryCharge;

  const applyPromo = async () => {
    setPromoError("");
    setPromoResult(null);
    try {
      const res = await api.validatePromo(promoCode, subtotal);
      setPromoResult({ discount_amount: res.discount_amount, description: res.description });
    } catch (err) {
      setPromoError(err instanceof Error ? err.message : "Invalid code");
    }
  };

  const placeOrder = async () => {
    if (!address.trim()) return;
    setPlacing(true);
    try {
      const res = await api.createOrder({
        address,
        payment_method: paymentMethod,
        promo_code: promoResult ? promoCode : undefined,
      });
      setOrderPlaced({ order_id: res.order_id, total: res.total });
      await clearCart();
    } catch (err) {
      console.error(err);
    } finally {
      setPlacing(false);
    }
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 shadow-sm max-w-md w-full text-center">
          <CheckCircle size={64} className="text-emerald-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed!</h2>
          <p className="text-gray-500 mb-1">Order #{orderPlaced.order_id}</p>
          <p className="text-gray-500 mb-6">Total: &#8377;{orderPlaced.total.toFixed(2)}</p>
          <p className="text-emerald-600 font-medium mb-6">Estimated delivery: 10-15 minutes</p>
          <div className="flex gap-3">
            <button onClick={() => navigate("/orders")} className="flex-1 bg-yellow-400 text-gray-900 py-3 rounded-xl font-bold">
              View Orders
            </button>
            <button onClick={() => navigate("/")} className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl font-medium">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-gray-500 hover:text-gray-900 mb-4">
          <ArrowLeft size={20} /> Back
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

        <div className="md:flex gap-6">
          <div className="flex-1 space-y-4">
            {/* Delivery Address */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={20} className="text-yellow-500" />
                <h3 className="font-bold text-gray-900">Delivery Address</h3>
              </div>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your full delivery address..."
                rows={3}
                className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-yellow-400 resize-none"
              />
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard size={20} className="text-yellow-500" />
                <h3 className="font-bold text-gray-900">Payment Method</h3>
              </div>
              <div className="space-y-2">
                {[
                  { value: "cod", label: "Cash on Delivery" },
                  { value: "upi", label: "UPI" },
                  { value: "card", label: "Credit/Debit Card" },
                ].map((method) => (
                  <label key={method.value} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${paymentMethod === method.value ? "border-yellow-400 bg-yellow-50" : "border-gray-200"}`}>
                    <input
                      type="radio"
                      name="payment"
                      value={method.value}
                      checked={paymentMethod === method.value}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="accent-yellow-500"
                    />
                    <span className="text-sm font-medium">{method.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Promo Code */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Tag size={20} className="text-yellow-500" />
                <h3 className="font-bold text-gray-900">Promo Code</h3>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  placeholder="Enter promo code"
                  className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-yellow-400 uppercase"
                />
                <button
                  onClick={applyPromo}
                  disabled={!promoCode}
                  className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
                >
                  Apply
                </button>
              </div>
              {promoResult && (
                <p className="text-emerald-600 text-sm mt-2">
                  {promoResult.description} - You save &#8377;{promoResult.discount_amount.toFixed(2)}!
                </p>
              )}
              {promoError && <p className="text-red-500 text-sm mt-2">{promoError}</p>}
            </div>
          </div>

          {/* Order Summary */}
          <div className="md:w-80 mt-6 md:mt-0">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-20">
              <h3 className="font-bold text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product_id} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate flex-1">{item.image} {item.name} x{item.quantity}</span>
                    <span className="font-medium ml-2">&#8377;{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span>&#8377;{subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount</span>
                    <span>-&#8377;{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Delivery</span>
                  <span className={deliveryCharge === 0 ? "text-emerald-600" : ""}>
                    {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="border-t border-gray-100 pt-2 flex justify-between">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-gray-900">&#8377;{total.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={placeOrder}
                disabled={placing || !address.trim()}
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-3 rounded-xl mt-4 transition-colors disabled:opacity-50"
              >
                {placing ? "Placing Order..." : `Place Order - ₹${total.toFixed(2)}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
