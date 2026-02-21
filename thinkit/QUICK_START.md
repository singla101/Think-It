# 🚀 Thinkit Quick Commerce - Quick Start Guide

## ⚡ **Fastest Way to Run (Recommended)**

### **Step 1: Using Live Server in VS Code (1 minute)**

1. **Open the project folder in VS Code**
   - File → Open Folder → Select `c:\Users\Lenovo\Downloads\blinkit clone 2\thinkit`

2. **Install Live Server Extension** (if not already installed)
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Click Install (by Ritwick Dey)

3. **Start Live Server**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Browser opens automatically at `http://localhost:5500`

✅ **Done! App is running!**

---

## 🛠️ **Alternative: Using Windows Command Line**

### **Option A: Python (Windows 10/11 built-in)**

```powershell
# Open PowerShell or CMD
cd c:\Users\Lenovo\Downloads\blinkit clone 2\thinkit

# Run Python server
python -m http.server 8080
```

Open browser: `http://localhost:8080`

### **Option B: Node.js HTTP Server** (if Node.js installed)

```powershell
npm install -g http-server

cd c:\Users\Lenovo\Downloads\blinkit clone 2\thinkit

http-server -p 8080
```

Open browser: `http://localhost:8080`

---

## 📱 **What You Can Do**

✅ Browse home page with categories & products  
✅ View all products with filtering & sorting  
✅ View product details  
✅ Add/remove items to/from cart  
✅ Proceed to checkout  
✅ Place orders (saved in browser)  
✅ View order history in profile  
✅ Search products globally  
✅ Apply promo codes (WELCOME30, SAVE10)  

---

## 🎯 **Key Features Already Working**

### **Home Page**
- Hero section with call-to-action
- Browse by category
- Featured products carousel
- Quick search

### **Products Page**
- Filter by category & price
- Sort by price, rating, newest
- 8 sample products loaded
- Product images (emoji), ratings, reviews

### **Product Details**
- Full product information
- Quantity selector
- Add to cart & wishlist
- Related products
- Delivery info

### **Shopping Cart**
- Add/remove items
- Adjust quantities
- Apply discount code
  - Use: **WELCOME30** → 30% off
  - Use: **SAVE10** → 10% off
- Free delivery on orders ₹499+
- Proceed to checkout

### **Checkout**
- Delivery address form
- Payment method selection (COD, Card, Wallet, NetBanking)
- Order summary
- Place order

### **Profile**
- View order history
- Account settings
- Reorder from previous orders
- Logout

---

## 📊 **Sample Data Available**

8 products included:
1. Fresh Tomatoes 🍅 - ₹45
2. Organic Milk 🥛 - ₹65
3. Whole Wheat Bread 🍞 - ₹35
4. Bananas 🍌 - ₹50
5. Apple Juice 🧃 - ₹120
6. Cheddar Cheese 🧀 - ₹180
7. Eggs 🥚 - ₹55
8. Carrots 🥕 - ₹30

---

## 🎨 **Colors & Design**

- **Primary**: Gold (#ffd700)
- **Secondary**: Green (#12b981)
- **Dark**: #1f2937
- **Light**: #f9fafb

---

## 💾 **Data Storage**

All data stored in browser **Local Storage**:
- `thinkit_cart` - Shopping items
- `thinkit_user` - Profile data
- `thinkit_orders` - Order history

Clear data: Open DevTools (F12) → Application → Local Storage → Clear

---

## 🔧 **File Locations**

```
thinkit/
├── index.html                 ← Start here
├── package.json
├── tsconfig.json
├── README.md
│
├── styles/
│   ├── global.css
│   ├── header.css
│   └── footer.css
│
├── js/
│   ├── main.js
│   └── utils/
│
└── pages/
    ├── home/         (index.html starts here)
    ├── products/
    ├── product-detail/
    ├── cart/
    ├── checkout/
    └── profile/
```

---

## 🐛 **Troubleshooting**

### Issue: Page shows blank or "Cannot find element"
**Solution**: Make sure you're running from a local server, NOT opening `file://` in browser

### Issue: Styles not loading
**Solution**: Check browser console (F12) for file path errors

### Issue: Cart not persisting across page reload
**Solution**: Check if Local Storage is enabled in your browser

### Issue: JavaScript errors in console
**Solution**: Most likely missing local server. Use Live Server extension.

---

## 📈 **Next Steps**

1. **Try it out**: Navigate all pages
2. **Add products**: Edit mock data in `home.js`, `products.js`
3. **Customize colors**: Edit `styles/global.css` `:root` variables
4. **Add features**: Modify TypeScript files (.ts) and compile with `tsc`

---

## 💡 **Pro Tips**

- Use **Ctrl+Shift+I** (F12) to open browser DevTools
- Check **Application** tab to see Local Storage data
- Use **Console** tab to debug JavaScript
- Press **Ctrl+R** to reload if somethings weird
- Use **Ctrl+Shift+Delete** to clear browser cache

---

## ✨ **That's it!**

Your quick commerce app is ready to run. Enjoy! 🎉

For detailed documentation, see **README.md**
