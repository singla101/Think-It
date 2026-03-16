import aiosqlite
import os

def get_db_path() -> str:
    env_path = os.environ.get("DB_PATH", "")
    if env_path:
        return env_path
    # Use /data/app.db if /data exists (deployed), otherwise local
    if os.path.isdir("/data"):
        return "/data/app.db"
    return os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "app.db")

DB_PATH = get_db_path()


async def get_db():
    db = await aiosqlite.connect(DB_PATH)
    db.row_factory = aiosqlite.Row
    await db.execute("PRAGMA journal_mode=WAL")
    await db.execute("PRAGMA foreign_keys=ON")
    try:
        yield db
    finally:
        await db.close()


async def init_db():
    db_dir = os.path.dirname(os.path.abspath(DB_PATH))
    if db_dir:
        os.makedirs(db_dir, exist_ok=True)
    db = await aiosqlite.connect(DB_PATH)
    await db.execute("PRAGMA journal_mode=WAL")
    await db.execute("PRAGMA foreign_keys=ON")

    await db.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            phone TEXT,
            password_hash TEXT NOT NULL,
            address TEXT DEFAULT '',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price REAL NOT NULL,
            original_price REAL,
            category TEXT NOT NULL,
            image TEXT DEFAULT '',
            rating REAL DEFAULT 0,
            reviews INTEGER DEFAULT 0,
            in_stock INTEGER DEFAULT 1,
            description TEXT DEFAULT '',
            delivery_time TEXT DEFAULT '10-15 mins',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS cart_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL DEFAULT 1,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
            UNIQUE(user_id, product_id)
        );

        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            total REAL NOT NULL,
            subtotal REAL NOT NULL,
            discount REAL DEFAULT 0,
            delivery_charge REAL DEFAULT 0,
            promo_code TEXT,
            status TEXT DEFAULT 'placed',
            address TEXT NOT NULL,
            payment_method TEXT DEFAULT 'cod',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS order_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            product_id INTEGER NOT NULL,
            product_name TEXT NOT NULL,
            product_image TEXT DEFAULT '',
            price REAL NOT NULL,
            quantity INTEGER NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
            FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
        );

        CREATE TABLE IF NOT EXISTS promo_codes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            code TEXT UNIQUE NOT NULL,
            discount_percent REAL NOT NULL,
            min_order REAL DEFAULT 0,
            description TEXT DEFAULT '',
            active INTEGER DEFAULT 1
        );
    """)

    # Seed products if empty
    cursor = await db.execute("SELECT COUNT(*) FROM products")
    count = (await cursor.fetchone())[0]
    if count == 0:
        products = [
            ("Fresh Tomatoes", 45, 60, "vegetables", "🍅", 4.5, 128, 1, "Fresh red tomatoes sourced daily from local farms", "10-15 mins"),
            ("Organic Milk", 65, 75, "dairy", "🥛", 4.7, 256, 1, "Pure organic milk from local farms", "10-15 mins"),
            ("Whole Wheat Bread", 35, 45, "bakery", "🍞", 4.3, 89, 1, "Freshly baked whole wheat bread", "10-15 mins"),
            ("Bananas (1kg)", 50, 70, "fruits", "🍌", 4.6, 342, 1, "Fresh yellow bananas", "10-15 mins"),
            ("Apple Juice", 120, 150, "beverages", "🧃", 4.4, 167, 1, "Fresh pressed apple juice", "10-15 mins"),
            ("Cheddar Cheese", 180, 220, "dairy", "🧀", 4.5, 95, 1, "Premium cheddar cheese", "10-15 mins"),
            ("Eggs (6 count)", 55, 65, "dairy", "🥚", 4.8, 428, 1, "Fresh farm eggs", "10-15 mins"),
            ("Carrots (500g)", 30, 40, "vegetables", "🥕", 4.4, 112, 1, "Fresh organic carrots", "10-15 mins"),
            ("Strawberries (250g)", 90, 120, "fruits", "🍓", 4.6, 203, 1, "Sweet fresh strawberries", "10-15 mins"),
            ("Greek Yogurt", 75, 95, "dairy", "🥣", 4.5, 178, 1, "Creamy Greek yogurt", "10-15 mins"),
            ("Onions (1kg)", 35, 45, "vegetables", "🧅", 4.3, 290, 1, "Fresh red onions", "10-15 mins"),
            ("Butter (200g)", 55, 65, "dairy", "🧈", 4.6, 156, 1, "Pure cream butter", "10-15 mins"),
            ("Potatoes (1kg)", 40, 50, "vegetables", "🥔", 4.4, 310, 1, "Farm fresh potatoes", "10-15 mins"),
            ("Orange Juice", 100, 130, "beverages", "🍊", 4.3, 145, 1, "Fresh squeezed orange juice", "10-15 mins"),
            ("Croissants (4 pack)", 120, 150, "bakery", "🥐", 4.5, 87, 1, "Flaky buttery croissants", "10-15 mins"),
            ("Mango (1kg)", 80, 110, "fruits", "🥭", 4.7, 267, 1, "Sweet Alphonso mangoes", "10-15 mins"),
            ("Spinach (250g)", 25, 35, "vegetables", "🥬", 4.2, 98, 1, "Fresh organic spinach", "10-15 mins"),
            ("Chocolate Cake Slice", 95, 120, "bakery", "🍰", 4.6, 134, 1, "Rich chocolate cake", "10-15 mins"),
            ("Cookies Pack", 60, 80, "snacks", "🍪", 4.4, 189, 1, "Assorted butter cookies", "10-15 mins"),
            ("Chips (Large)", 45, 55, "snacks", "🍟", 4.3, 245, 1, "Classic salted chips", "10-15 mins"),
            ("Ice Cream (500ml)", 150, 190, "frozen", "🍦", 4.7, 312, 1, "Premium vanilla ice cream", "10-15 mins"),
            ("Frozen Peas (500g)", 55, 70, "frozen", "❄️", 4.2, 87, 1, "Quick-frozen green peas", "10-15 mins"),
            ("Green Tea (25 bags)", 110, 140, "beverages", "🍵", 4.5, 176, 1, "Premium green tea bags", "10-15 mins"),
            ("Rice (1kg)", 65, 80, "pantry", "🍚", 4.4, 234, 1, "Premium basmati rice", "10-15 mins"),
        ]
        await db.executemany(
            """INSERT INTO products (name, price, original_price, category, image, rating, reviews, in_stock, description, delivery_time)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            products
        )

    # Seed promo codes if empty
    cursor = await db.execute("SELECT COUNT(*) FROM promo_codes")
    count = (await cursor.fetchone())[0]
    if count == 0:
        promos = [
            ("WELCOME30", 30, 0, "Get 30% off on your first order"),
            ("SAVE10", 10, 500, "Get 10% off on orders above ₹500"),
            ("SAVE15", 15, 300, "Get 15% off on orders above ₹300"),
        ]
        await db.executemany(
            "INSERT INTO promo_codes (code, discount_percent, min_order, description) VALUES (?, ?, ?, ?)",
            promos
        )

    await db.commit()
    await db.close()
