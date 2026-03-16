from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import jwt
import datetime
import aiosqlite
from contextlib import asynccontextmanager
import bcrypt as _bcrypt

from app.database import get_db, init_db

SECRET_KEY = "thinkit-secret-key-2026"
ALGORITHM = "HS256"


@asynccontextmanager
async def lifespan(application: FastAPI):
    await init_db()
    yield

app = FastAPI(lifespan=lifespan)

# Disable CORS. Do not remove this for full-stack development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)


# ---- Pydantic Models ----

class UserSignup(BaseModel):
    name: str
    email: str
    phone: str = ""
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None

class CartItemAdd(BaseModel):
    product_id: int
    quantity: int = 1

class CartItemUpdate(BaseModel):
    quantity: int

class OrderCreate(BaseModel):
    address: str
    payment_method: str = "cod"
    promo_code: Optional[str] = None

class PromoValidate(BaseModel):
    code: str
    subtotal: float


# ---- Auth Helpers ----

def create_token(user_id: int) -> str:
    payload = {
        "user_id": user_id,
        "exp": datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=30)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

def decode_token(token: str) -> int:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload["user_id"]
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_current_user(token: str = "", db: aiosqlite.Connection = Depends(get_db)):
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    if token.startswith("Bearer "):
        token = token[7:]
    user_id = decode_token(token)
    cursor = await db.execute("SELECT * FROM users WHERE id = ?", (user_id,))
    user = await cursor.fetchone()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return dict(user)


# ---- Health Check ----

@app.get("/healthz")
async def healthz():
    return {"status": "ok"}


# ---- Auth Endpoints ----

@app.post("/api/auth/signup")
async def signup(data: UserSignup, db: aiosqlite.Connection = Depends(get_db)):
    cursor = await db.execute("SELECT id FROM users WHERE email = ?", (data.email,))
    existing = await cursor.fetchone()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    password_hash = _bcrypt.hashpw(data.password.encode(), _bcrypt.gensalt()).decode()
    cursor = await db.execute(
        "INSERT INTO users (name, email, phone, password_hash) VALUES (?, ?, ?, ?)",
        (data.name, data.email, data.phone, password_hash)
    )
    await db.commit()
    user_id = cursor.lastrowid
    token = create_token(user_id)
    return {
        "token": token,
        "user": {"id": user_id, "name": data.name, "email": data.email, "phone": data.phone}
    }

@app.post("/api/auth/login")
async def login(data: UserLogin, db: aiosqlite.Connection = Depends(get_db)):
    cursor = await db.execute("SELECT * FROM users WHERE email = ?", (data.email,))
    user = await cursor.fetchone()
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    user = dict(user)
    if not _bcrypt.checkpw(data.password.encode(), user["password_hash"].encode()):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_token(user["id"])
    return {
        "token": token,
        "user": {"id": user["id"], "name": user["name"], "email": user["email"], "phone": user["phone"], "address": user["address"]}
    }

@app.get("/api/auth/me")
async def get_me(authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)
    return {"id": user["id"], "name": user["name"], "email": user["email"], "phone": user["phone"], "address": user["address"]}

@app.put("/api/auth/me")
async def update_me(data: UserUpdate, authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)
    updates = []
    params: list = []
    if data.name is not None:
        updates.append("name = ?")
        params.append(data.name)
    if data.phone is not None:
        updates.append("phone = ?")
        params.append(data.phone)
    if data.address is not None:
        updates.append("address = ?")
        params.append(data.address)

    if updates:
        params.append(user["id"])
        await db.execute(f"UPDATE users SET {', '.join(updates)} WHERE id = ?", params)
        await db.commit()

    cursor = await db.execute("SELECT * FROM users WHERE id = ?", (user["id"],))
    updated_user = dict(await cursor.fetchone())
    return {"id": updated_user["id"], "name": updated_user["name"], "email": updated_user["email"], "phone": updated_user["phone"], "address": updated_user["address"]}


# ---- Products Endpoints ----

@app.get("/api/products")
async def get_products(category: Optional[str] = None, search: Optional[str] = None, sort: Optional[str] = None, max_price: Optional[float] = None, db: aiosqlite.Connection = Depends(get_db)):
    query = "SELECT * FROM products WHERE in_stock = 1"
    params: list = []

    if category:
        query += " AND category = ?"
        params.append(category)

    if search:
        query += " AND LOWER(name) LIKE ?"
        params.append(f"%{search.lower()}%")

    if max_price is not None:
        query += " AND price <= ?"
        params.append(max_price)

    if sort == "price-low":
        query += " ORDER BY price ASC"
    elif sort == "price-high":
        query += " ORDER BY price DESC"
    elif sort == "rating":
        query += " ORDER BY rating DESC"
    else:
        query += " ORDER BY id ASC"

    cursor = await db.execute(query, params)
    rows = await cursor.fetchall()
    products = []
    for row in rows:
        r = dict(row)
        r["in_stock"] = bool(r["in_stock"])
        products.append(r)
    return products

@app.get("/api/products/{product_id}")
async def get_product(product_id: int, db: aiosqlite.Connection = Depends(get_db)):
    cursor = await db.execute("SELECT * FROM products WHERE id = ?", (product_id,))
    row = await cursor.fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Product not found")
    r = dict(row)
    r["in_stock"] = bool(r["in_stock"])
    return r

@app.get("/api/categories")
async def get_categories(db: aiosqlite.Connection = Depends(get_db)):
    cursor = await db.execute("SELECT DISTINCT category FROM products ORDER BY category")
    rows = await cursor.fetchall()
    return [row["category"] for row in rows]


# ---- Cart Endpoints ----

@app.get("/api/cart")
async def get_cart(authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)
    cursor = await db.execute("""
        SELECT ci.id, ci.product_id, ci.quantity, p.name, p.price, p.original_price, p.image, p.category
        FROM cart_items ci
        JOIN products p ON ci.product_id = p.id
        WHERE ci.user_id = ?
    """, (user["id"],))
    rows = await cursor.fetchall()
    return [dict(row) for row in rows]

@app.post("/api/cart")
async def add_to_cart(data: CartItemAdd, authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)

    cursor = await db.execute("SELECT id FROM products WHERE id = ?", (data.product_id,))
    if not await cursor.fetchone():
        raise HTTPException(status_code=404, detail="Product not found")

    cursor = await db.execute(
        "SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?",
        (user["id"], data.product_id)
    )
    existing = await cursor.fetchone()
    if existing:
        existing = dict(existing)
        new_qty = existing["quantity"] + data.quantity
        await db.execute("UPDATE cart_items SET quantity = ? WHERE id = ?", (new_qty, existing["id"]))
    else:
        await db.execute(
            "INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)",
            (user["id"], data.product_id, data.quantity)
        )

    await db.commit()
    return {"message": "Added to cart"}

@app.put("/api/cart/{product_id}")
async def update_cart_item(product_id: int, data: CartItemUpdate, authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)

    if data.quantity <= 0:
        await db.execute("DELETE FROM cart_items WHERE user_id = ? AND product_id = ?", (user["id"], product_id))
    else:
        await db.execute(
            "UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?",
            (data.quantity, user["id"], product_id)
        )
    await db.commit()
    return {"message": "Cart updated"}

@app.delete("/api/cart/{product_id}")
async def remove_from_cart(product_id: int, authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)
    await db.execute("DELETE FROM cart_items WHERE user_id = ? AND product_id = ?", (user["id"], product_id))
    await db.commit()
    return {"message": "Removed from cart"}

@app.delete("/api/cart")
async def clear_cart(authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)
    await db.execute("DELETE FROM cart_items WHERE user_id = ?", (user["id"],))
    await db.commit()
    return {"message": "Cart cleared"}


# ---- Promo Code Endpoints ----

@app.post("/api/promo/validate")
async def validate_promo(data: PromoValidate, db: aiosqlite.Connection = Depends(get_db)):
    cursor = await db.execute(
        "SELECT * FROM promo_codes WHERE UPPER(code) = ? AND active = 1",
        (data.code.upper(),)
    )
    promo = await cursor.fetchone()
    if not promo:
        raise HTTPException(status_code=400, detail="Invalid promo code")

    promo = dict(promo)
    if data.subtotal < promo["min_order"]:
        raise HTTPException(status_code=400, detail=f"Minimum order of {promo['min_order']} required")

    discount = data.subtotal * (promo["discount_percent"] / 100)
    return {
        "valid": True,
        "code": promo["code"],
        "discount_percent": promo["discount_percent"],
        "discount_amount": round(discount, 2),
        "description": promo["description"]
    }

@app.get("/api/promos")
async def get_promos(db: aiosqlite.Connection = Depends(get_db)):
    cursor = await db.execute("SELECT code, discount_percent, min_order, description FROM promo_codes WHERE active = 1")
    rows = await cursor.fetchall()
    return [dict(row) for row in rows]


# ---- Order Endpoints ----

@app.post("/api/orders")
async def create_order(data: OrderCreate, authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)

    cursor = await db.execute("""
        SELECT ci.product_id, ci.quantity, p.name, p.price, p.image
        FROM cart_items ci
        JOIN products p ON ci.product_id = p.id
        WHERE ci.user_id = ?
    """, (user["id"],))
    cart_items = [dict(row) for row in await cursor.fetchall()]

    if not cart_items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    subtotal = sum(item["price"] * item["quantity"] for item in cart_items)

    discount = 0.0
    if data.promo_code:
        cursor = await db.execute(
            "SELECT * FROM promo_codes WHERE UPPER(code) = ? AND active = 1",
            (data.promo_code.upper(),)
        )
        promo = await cursor.fetchone()
        if promo:
            promo = dict(promo)
            if subtotal >= promo["min_order"]:
                discount = subtotal * (promo["discount_percent"] / 100)

    delivery_charge = 0.0 if subtotal >= 499 else 40.0
    total = subtotal - discount + delivery_charge

    cursor = await db.execute(
        """INSERT INTO orders (user_id, total, subtotal, discount, delivery_charge, promo_code, address, payment_method)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
        (user["id"], round(total, 2), round(subtotal, 2), round(discount, 2), delivery_charge, data.promo_code, data.address, data.payment_method)
    )
    order_id = cursor.lastrowid

    for item in cart_items:
        await db.execute(
            """INSERT INTO order_items (order_id, product_id, product_name, product_image, price, quantity)
               VALUES (?, ?, ?, ?, ?, ?)""",
            (order_id, item["product_id"], item["name"], item["image"], item["price"], item["quantity"])
        )

    await db.execute("DELETE FROM cart_items WHERE user_id = ?", (user["id"],))
    await db.commit()

    return {
        "order_id": order_id,
        "total": round(total, 2),
        "subtotal": round(subtotal, 2),
        "discount": round(discount, 2),
        "delivery_charge": delivery_charge,
        "status": "placed",
        "message": "Order placed successfully!"
    }

@app.get("/api/orders")
async def get_orders(authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)
    cursor = await db.execute(
        "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC",
        (user["id"],)
    )
    orders = [dict(row) for row in await cursor.fetchall()]

    for order in orders:
        cursor = await db.execute(
            "SELECT * FROM order_items WHERE order_id = ?",
            (order["id"],)
        )
        order["items"] = [dict(row) for row in await cursor.fetchall()]

    return orders

@app.get("/api/orders/{order_id}")
async def get_order(order_id: int, authorization: str = Header(default=""), db: aiosqlite.Connection = Depends(get_db)):
    user = await get_current_user(authorization, db)
    cursor = await db.execute(
        "SELECT * FROM orders WHERE id = ? AND user_id = ?",
        (order_id, user["id"])
    )
    order = await cursor.fetchone()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    order = dict(order)
    cursor = await db.execute("SELECT * FROM order_items WHERE order_id = ?", (order_id,))
    order["items"] = [dict(row) for row in await cursor.fetchall()]
    return order
