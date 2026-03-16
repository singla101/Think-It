import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Search, Zap, LogOut, Package, Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <Zap className="text-yellow-400" size={28} />
            <span className="text-yellow-400">Think</span>
            <span>It</span>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:border-yellow-400 focus:outline-none"
              />
            </div>
          </form>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Link to="/orders" className="flex items-center gap-1 hover:text-yellow-400 transition-colors">
                  <Package size={20} />
                  <span className="text-sm">Orders</span>
                </Link>
                <Link to="/profile" className="flex items-center gap-1 hover:text-yellow-400 transition-colors">
                  <User size={20} />
                  <span className="text-sm">{user.name.split(" ")[0]}</span>
                </Link>
                <Link to="/cart" className="relative flex items-center gap-1 hover:text-yellow-400 transition-colors">
                  <ShoppingCart size={20} />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {itemCount}
                    </span>
                  )}
                </Link>
                <button onClick={logout} className="hover:text-yellow-400 transition-colors">
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <Link to="/login" className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
                Login
              </Link>
            )}
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:border-yellow-400 focus:outline-none"
                />
              </div>
            </form>
            {user ? (
              <div className="flex flex-col gap-2">
                <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 py-2 hover:text-yellow-400">
                  <Package size={20} /> Orders
                </Link>
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 py-2 hover:text-yellow-400">
                  <User size={20} /> Profile
                </Link>
                <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 py-2 hover:text-yellow-400">
                  <ShoppingCart size={20} /> Cart ({itemCount})
                </Link>
                <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="flex items-center gap-2 py-2 hover:text-yellow-400 text-left">
                  <LogOut size={20} /> Logout
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-semibold text-center">
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
