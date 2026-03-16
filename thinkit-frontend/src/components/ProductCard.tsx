import { Star, Plus, Clock } from "lucide-react";
import { Product } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  const handleAdd = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      navigate("/login");
      return;
    }
    setAdding(true);
    try {
      await addToCart(product.id);
    } catch (err) {
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer border border-gray-100 overflow-hidden group"
    >
      <div className="relative bg-gray-50 p-4 flex items-center justify-center h-36">
        <span className="text-6xl group-hover:scale-110 transition-transform duration-200">{product.image}</span>
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-md">
            {discount}% OFF
          </span>
        )}
      </div>

      <div className="p-3">
        <div className="flex items-center gap-1 mb-1">
          <Clock size={12} className="text-emerald-500" />
          <span className="text-xs text-emerald-600 font-medium">{product.delivery_time}</span>
        </div>

        <h3 className="font-medium text-gray-800 text-sm truncate">{product.name}</h3>

        <div className="flex items-center gap-1 mt-1">
          <Star size={12} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs text-gray-500">{product.rating} ({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-900">&#8377;{product.price}</span>
            {product.original_price && product.original_price > product.price && (
              <span className="text-xs text-gray-400 line-through">&#8377;{product.original_price}</span>
            )}
          </div>

          <button
            onClick={handleAdd}
            disabled={adding}
            className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 p-1.5 rounded-lg transition-colors disabled:opacity-50"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
