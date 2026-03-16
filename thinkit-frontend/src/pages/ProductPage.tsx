import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api, Product } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Star, Clock, Truck, Shield, Minus, Plus, ArrowLeft } from "lucide-react";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.getProduct(Number(id))
      .then(setProduct)
      .catch(() => navigate("/"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!product) return;
    setAdding(true);
    try {
      await addToCart(product.id, quantity);
      navigate("/cart");
    } catch (err) {
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="bg-gray-200 h-64 rounded-xl mb-6" />
          <div className="bg-gray-200 h-8 w-1/2 rounded mb-4" />
          <div className="bg-gray-200 h-4 w-1/3 rounded" />
        </div>
      </div>
    );
  }

  if (!product) return null;

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-gray-500 hover:text-gray-900 mb-6">
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="md:flex">
            <div className="bg-gray-50 p-8 md:p-12 flex items-center justify-center md:w-1/2">
              <span className="text-9xl">{product.image}</span>
            </div>

            <div className="p-6 md:p-8 md:w-1/2">
              <span className="inline-block bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full capitalize mb-3">
                {product.category}
              </span>

              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-medium text-emerald-700">{product.rating}</span>
                </div>
                <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-gray-900">&#8377;{product.price}</span>
                {product.original_price && product.original_price > product.price && (
                  <>
                    <span className="text-lg text-gray-400 line-through">&#8377;{product.original_price}</span>
                    <span className="bg-emerald-100 text-emerald-700 text-sm font-medium px-2 py-1 rounded">
                      {discount}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="text-gray-600 mb-6">{product.description}</p>

              <div className="flex flex-wrap gap-3 mb-6">
                <div className="flex items-center gap-2 bg-emerald-50 rounded-lg px-3 py-2">
                  <Clock size={16} className="text-emerald-500" />
                  <span className="text-sm text-emerald-700">{product.delivery_time}</span>
                </div>
                <div className="flex items-center gap-2 bg-blue-50 rounded-lg px-3 py-2">
                  <Truck size={16} className="text-blue-500" />
                  <span className="text-sm text-blue-700">Free delivery &#8377;499+</span>
                </div>
                <div className="flex items-center gap-2 bg-yellow-50 rounded-lg px-3 py-2">
                  <Shield size={16} className="text-yellow-600" />
                  <span className="text-sm text-yellow-700">Quality assured</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm text-gray-600">Quantity:</span>
                <div className="flex items-center gap-2 border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-50 rounded-l-lg"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-50 rounded-r-lg"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={adding}
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-3 rounded-xl transition-colors disabled:opacity-50 text-lg"
              >
                {adding ? "Adding..." : `Add to Cart - ₹${product.price * quantity}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
