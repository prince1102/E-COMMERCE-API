# 🛒  E-Commerce Backend

Welcome to the ** E-Commerce Backend** project!  
This is a **Node.js + Express.js + MongoDB** backend API for managing products, users, cart, and orders for an online footwear store. 🚀

---

## ⚙️ Tech Stack

- **Node.js** – JavaScript runtime environment  
- **Express.js** – Web framework for APIs  
- **MongoDB** – NoSQL database  
- **Mongoose** – MongoDB object modeling  
- **dotenv** – Manage environment variables securely  
- **JWT (JSON Web Token)** – Authentication & Authorization  
- **bcrypt.js** – Password hashing  
- **Cloudinary** – Image uploads for products  

---

## 🧭 API User Endpoints

- **POST  -** `/api/users/register`  Register new user 👤  
- **POST  -** `/api/users/login`     Login user 🔐  

---

## 🧭 API Product Endpoints

- **GET    -** `/api/products`          Get all products 🛒  
- **POST   -** `/api/products`          Add a new product ✨  
- **PUT    -** `/api/products/:id`      Update product 📝  
- **DELETE -** `/api/products/:id`      Delete product ❌  

---

## 🧭 API Cart Endpoints

- **GET    -** `/api/cart`                  Get current user's cart 🛒  
- **POST   -** `/api/cart`                  Add a product to cart ➕  
- **PUT    -** `/api/cart/:productId`       Update quantity of a product 🔄  
- **DELETE -** `/api/cart/:productId`       Remove a product from cart ❌  
- **DELETE -** `/api/cart`                  Clear the entire cart 🗑️  

---

## 🔑 Environment Variables

Create a `.env` file in the root folder with:

