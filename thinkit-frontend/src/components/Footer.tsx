import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="text-yellow-400" size={24} />
              <span className="text-yellow-400 font-bold text-lg">Think It</span>
            </div>
            <p className="text-sm">Your favourite quick commerce platform. Get groceries and essentials delivered in 10-15 minutes.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-yellow-400 transition-colors">Home</a></li>
              <li><a href="/orders" className="hover:text-yellow-400 transition-colors">My Orders</a></li>
              <li><a href="/profile" className="hover:text-yellow-400 transition-colors">Profile</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>support@thinkit.store</li>
              <li>+91 98765 43210</li>
              <li>Mon-Sun: 6AM - 12AM</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-4 text-center text-sm">
          &copy; {new Date().getFullYear()} Think It. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
