# 🛒 Thinkit - Quick Commerce Frontend

A scalable, modern quick commerce (instant grocery delivery) frontend application built with **HTML**, **CSS**, and **TypeScript**.

## 📁 Project Structure

```
thinkit/
├── index.html                 # Home page entry point
├── package.json              # Project dependencies
├── tsconfig.json             # TypeScript configuration
│
├── styles/                   # Global stylesheets
│   ├── global.css           # Global styles & utilities
│   ├── header.css           # Header/navigation styles
│   └── footer.css           # Footer styles
│
├── js/                       # JavaScript utilities
│   ├── main.js              # Common functions
│   └── utils/
│       ├── api.ts           # Mock API services
│       └── storage.ts       # LocalStorage management
│
├── pages/                    # Page-specific files
│   ├── home/
│   │   ├── home.html        # Home page
│   │   ├── home.css         # Home page styles
│   │   └── home.ts          # Home page logic
│   │
│   ├── products/
│   │   ├── products.html    # Products listing
│   │   ├── products.css     # Products styles
│   │   └── products.ts      # Products logic
│   │
│   ├── product-detail/
│   │   ├── product-detail.html
│   │   ├── product-detail.css
│   │   └── product-detail.ts
│   │
│   ├── cart/
│   │   ├── cart.html
│   │   ├── cart.css
│   │   └── cart.ts
│   │
│   ├── checkout/
│   │   ├── checkout.html
│   │   ├── checkout.css
│   │   └── checkout.ts
│   │
│   └── profile/
│       ├── profile.html
│       ├── profile.css
│       └── profile.ts
│
├── assets/                   # Images & icons (for future use)
│   ├── images/
│   └── icons/
│
└── README.md                 # This file
```

## 🎯 Features

### ✅ Implemented
- **Home Page**: Hero section, category browsing, featured products
- **Products Page**: Complete product listing with filtering & sorting
- **Product Details**: Detailed product view with ratings, reviews, and related products
- **Shopping Cart**: Add/remove items, quantity management, order summary
- **Checkout**: Delivery address, payment method selection, order placement
- **User Profile**: Order history, account settings, address management
- **Search**: Global product search across all pages
- **Responsive Design**: Fully mobile-friendly interface
- **Local Storage**: Cart persistence and order history
- **Mock Data**: Pre-populated product data for demo

### 🔮 Features Ready to Extend
- Payment gateway integration
- User authentication
- Real API connections
- Order tracking
- Wishlist functionality
- Reviews & ratings system
- Push notifications
- Analytics & tracking

## 🚀 How to Run

### **Option 1: Using Live Server (Easiest for VS Code)**

1. Install the **Live Server** extension in VS Code (search "Live Server")
2. Navigate to the `thinkit` folder
3. Right-click on `index.html` and select **"Open with Live Server"**
4. The application opens automatically in your browser at `http://localhost:5500`

---

### **Option 2: Using Python HTTP Server**

**For Python 3.x:**
```bash
cd c:\Users\Lenovo\Downloads\blinkit clone 2\thinkit
python -m http.server 8080
```

Open browser: `http://localhost:8080`

**For Python 2.x:**
```bash
python -m SimpleHTTPServer 8080
```

---

### **Option 3: Using Node.js HTTP Server**

```bash
cd c:\Users\Lenovo\Downloads\blinkit clone 2\thinkit
npx http-server -p 8080
```

Open browser: `http://localhost:8080`

---

### **Option 4: Using Node.js with Serve Package**

```bash
cd c:\Users\Lenovo\Downloads\blinkit clone 2\thinkit
npm install
npm run serve
```

Open browser: `http://localhost:8080`

---

### **Option 5: Using PHP (if installed)**

```bash
cd c:\Users\Lenovo\Downloads\blinkit clone 2\thinkit
php -S localhost:8080
```

Open browser: `http://localhost:8080`

---

## 📝 Compiling TypeScript (Optional)

If you want to compile TypeScript files to JavaScript:

```bash
cd c:\Users\Lenovo\Downloads\blinkit clone 2\thinkit

# Install TypeScript
npm install -g typescript
# or
npm install typescript --save-dev

# Compile TypeScript
tsc

# Watch for changes
tsc --watch
```

The compiled `.js` files will be in the output directory (configured in `tsconfig.json`).

---

## 🎨 Styling Features

- **CSS Variables** for easy customization:
  - Primary Color: `#ffd700` (Gold)
  - Secondary Color: `#12b981` (Green)
  - Dark Color: `#1f2937`

- **Responsive Grid System** for flexible layouts
- **Flexbox & CSS Grid** for modern layouts
- **Smooth Transitions** and hover effects
- **Mobile-first Design** approach

---

## 💾 Data Management

### LocalStorage Keys Used:
- `thinkit_cart` - Shopping cart items
- `thinkit_user` - User profile data
- `thinkit_orders` - Order history

### Cart Item Structure:
```javascript
{
  id: "1",
  name: "Fresh Tomatoes",
  price: 45,
  originalPrice: 60,
  category: "vegetables",
  image: "🍅",
  quantity: 2
}
```

### Order Structure:
```javascript
{
  id: "TH1234567890",
  items: [...],
  subtotal: 500,
  deliveryCharge: 0,
  total: 500,
  deliveryAddress: {...},
  paymentMethod: "cod",
  orderDate: "2026-02-21T10:30:00Z",
  estimatedDelivery: "10:45 AM"
}
```

---

## 🔧 Development Tips

### Adding a New Page
1. Create a folder: `pages/page-name/`
2. Create three files:
   - `page-name.html` (structure)
   - `page-name.css` (styling)
   - `page-name.ts` (logic)
3. Import CSS in HTML: `<link rel="stylesheet" href="./page-name/page-name.css">`
4. Import script: `<script src="./page-name/page-name.js"></script>`

### Customizing Colors
Edit `styles/global.css`:
```css
:root {
  --primary-color: #ffd700;      /* Main color */
  --secondary-color: #12b981;    /* Accent color */
  --dark-color: #1f2937;         /* Dark background */
  --light-color: #f9fafb;        /* Light background */
}
```

### Adding Products
Edit `js/utils/api.ts` → `mockProducts` array

---

## 🌐 Browser Compatibility

- Chrome/Chromium (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

---

## 🔐 Security Notes

- All data stored locally (no backend)
- Suitable for demo/prototype only
- Use proper backend for production
- Implement authentication before deploying
- Validate inputs on both client and server

---

## 🎓 Learning Resources

- **HTML**: Structure of pages
- **CSS**: Styling with Grid/Flexbox, CSS Variables
- **TypeScript**: Type-safe logic and storage management
- **LocalStorage**: Client-side data persistence
- **Object-Oriented Programming**: Class-based architecture

---

## 📋 Pages Overview

| Page | Route | Features |
|------|-------|----------|
| Home | `/index.html` | Hero, categories, featured products |
| Products | `/pages/products/products.html` | Filtering, sorting, search |
| Product Detail | `/pages/product-detail/product-detail.html?id=X` | Details, related products |
| Cart | `/pages/cart/cart.html` | Manage items, promo codes |
| Checkout | `/pages/checkout/checkout.html` | Address, payment selection |
| Profile | `/pages/profile/profile.html` | Orders, account, settings |

---

## 🚀 Next Steps for Enhancement

1. **Backend Integration**
   - Connect to real API
   - Implement user authentication
   - Add database for products

2. **Payment Gateway**
   - Integrate Stripe/Razorpay
   - Handle transactions securely

3. **Performance**
   - Minify CSS/JS
   - Optimize images
   - Lazy loading for products

4. **Features**
   - Push notifications
   - Real-time order tracking
   - Analytics
   - Admin dashboard

5. **Testing**
   - Unit tests
   - Integration tests
   - E2E tests

---

## 📞 Support

For issues or questions:
1. Check browser console for errors (F12)
2. Review LocalStorage data (DevTools → Application)
3. Ensure files are served from a server, not `file://` protocol

---

## 📄 License

MIT License - Feel free to use for learning and projects!

---

**Happy Coding! 🚀**

Made with ❤️ for quick commerce enthusiasts
