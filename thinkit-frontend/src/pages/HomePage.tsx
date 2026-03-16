import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api, Product } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import { Clock, Truck, Shield, Tag, ChevronDown } from "lucide-react";

const CATEGORY_ICONS: Record<string, string> = {
  vegetables: "🥬",
  fruits: "🍎",
  dairy: "🥛",
  bakery: "🍞",
  beverages: "🥤",
  snacks: "🍿",
  frozen: "🧊",
  pantry: "🏪",
};

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("");
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    api.getCategories().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    api.getProducts({
      category: selectedCategory || undefined,
      search: searchQuery || undefined,
      sort: sortBy || undefined,
    })
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCategory, sortBy, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      {!searchQuery && (
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
            <div className="max-w-2xl">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                Groceries delivered in{" "}
                <span className="text-yellow-400">10-15 minutes</span>
              </h1>
              <p className="text-gray-300 text-lg mb-6">
                Fresh vegetables, fruits, dairy and more. Think it, get it!
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-gray-800 rounded-lg px-4 py-2">
                  <Clock size={18} className="text-yellow-400" />
                  <span className="text-sm">10-15 min delivery</span>
                </div>
                <div className="flex items-center gap-2 bg-gray-800 rounded-lg px-4 py-2">
                  <Truck size={18} className="text-emerald-400" />
                  <span className="text-sm">Free delivery above &#8377;499</span>
                </div>
                <div className="flex items-center gap-2 bg-gray-800 rounded-lg px-4 py-2">
                  <Shield size={18} className="text-blue-400" />
                  <span className="text-sm">100% quality assured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Promo Banner */}
        {!searchQuery && (
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-300 rounded-xl p-4 md:p-6 mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Tag size={24} className="text-gray-900" />
              <div>
                <p className="font-bold text-gray-900 text-lg">Use code WELCOME30</p>
                <p className="text-gray-700 text-sm">Get 30% off on your first order!</p>
              </div>
            </div>
          </div>
        )}

        {/* Search Results Header */}
        {searchQuery && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Search results for &quot;{searchQuery}&quot;
            </h2>
            <p className="text-gray-500 mt-1">{products.length} products found</p>
          </div>
        )}

        {/* Categories */}
        {!searchQuery && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              <button
                onClick={() => setSelectedCategory("")}
                className={`flex flex-col items-center gap-1 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === "" ? "bg-yellow-400 text-gray-900 shadow-md" : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                <span className="text-2xl">🛒</span>
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat === selectedCategory ? "" : cat)}
                  className={`flex flex-col items-center gap-1 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap capitalize transition-all ${
                    selectedCategory === cat ? "bg-yellow-400 text-gray-900 shadow-md" : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  <span className="text-2xl">{CATEGORY_ICONS[cat] || "📦"}</span>
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sort + Products */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">
            {selectedCategory ? <span className="capitalize">{selectedCategory}</span> : "All Products"}
          </h2>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 text-sm text-gray-700 focus:outline-none focus:border-yellow-400"
            >
              <option value="">Sort by</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl h-64 animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
