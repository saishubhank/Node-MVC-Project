# 🚀 Node.js MVC Backend Project

## 📌 Overview

This project is a **Node.js backend application** built using the **MVC (Model-View-Controller) architecture**. It provides RESTful APIs for managing **Users** and **Products** with reusable CRUD operations using factory functions.

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JavaScript (ES6)

---

## 📂 Project Structure

```
project
│
├── controllers
│     ProductController.js
│     UserController.js
│
├── models
│     ProductModel.js
│     UserModel.js
│
├── routes
│     ProductRouter.js
│     UserRouter.js
│
├── utility
│     crudFactory.js
│
├── app.js
├── package.json
└── .env
```

---

## ⚙️ Features

* ✅ MVC Architecture
* ✅ Reusable CRUD Factory Functions
* ✅ MongoDB Integration using Mongoose
* ✅ Input Validation & Error Handling
* ✅ Middleware Support
* ✅ Query Features (Sort, Select)

---

## 🔥 API Endpoints

### 👤 User APIs

| Method | Endpoint               | Description     |
| ------ | ---------------------- | --------------- |
| GET    | `/api/user`            | Get all users   |
| POST   | `/api/user`            | Create new user |
| GET    | `/api/user/:elementId` | Get user by ID  |
| DELETE | `/api/user/:elementId` | Delete user     |

---

### 🛍️ Product APIs

| Method | Endpoint                  | Description       |
| ------ | ------------------------- | ----------------- |
| GET    | `/api/product`            | Get all products  |
| POST   | `/api/product`            | Create product    |
| GET    | `/api/product/:elementId` | Get product by ID |
| DELETE | `/api/product/:elementId` | Delete product    |

---

## 🔍 Query Features

### Sort

```
GET /api/product?sort=price inc
GET /api/product?sort=price desc
```

### Select Fields

```
GET /api/product?select=name price
```

---

## 🧠 Key Concepts Used

* MVC Architecture
* Factory Design Pattern
* Middleware in Express
* Mongoose Schema & Validation
* Async/Await Handling

---

## 🔐 Environment Variables

Create a `.env` file in root:

```
PORT=3000
DB_USER=your_username
DB_PASSWORD=your_password
```

---

## ▶️ Run Locally

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
npm install
npm run dev
```

---

## 📸 Sample Request

```json
POST /api/product
{
  "name": "Shoes",
  "price": 2000,
  "categories": ["Fashion"],
  "description": "Running shoes",
  "stock_quantity": 10,
  "brand": "Nike"
}
```

---

## 🌟 Future Improvements

* Pagination
* Authentication (JWT)
* Role-based Authorization
* Deployment (Render / Railway)

---

## 👨‍💻 Author

**Sai Shubhank Sangani**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
