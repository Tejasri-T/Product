# ProductVault

A full-stack product inventory management application built with FastAPI and React. It provides a clean interface to create, read, update, and delete products stored in a PostgreSQL database.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Reference](#api-reference)
- [Database Schema](#database-schema)

---

## Tech Stack

| Layer     | Technology                     |
| --------- | ------------------------------ |
| Backend   | Python, FastAPI, SQLAlchemy    |
| Frontend  | React 19, Vite 8               |
| Database  | PostgreSQL                     |
| Styling   | Vanilla CSS (dark monochrome)  |

---

## Project Structure

```
Products/
├── main.py              # FastAPI application and route definitions
├── models.py            # Pydantic request/response models
├── db_models.py         # SQLAlchemy ORM models
├── database.py          # Database engine and session configuration
├── frontend/
│   ├── index.html       # HTML entry point
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx         # React entry point
│       ├── addProduct.jsx   # Main app component (form, search, layout)
│       ├── products.jsx     # Product grid display component
│       └── index.css        # Global styles and design tokens
```

---

## Prerequisites

- Python 3.9 or higher
- Node.js 18 or higher
- PostgreSQL running locally
- pip (Python package manager)

---

## Getting Started

### Backend Setup

1. Create and activate a virtual environment:

   ```bash
   python -m venv venv
   source venv/bin/activate        # Linux / macOS
   venv\Scripts\activate           # Windows
   ```

2. Install Python dependencies:

   ```bash
   pip install fastapi uvicorn sqlalchemy psycopg2-binary
   ```

3. Configure the database connection in `database.py`:

   ```python
   db_url = "postgresql://username:password@localhost:5432/fastapi_products"
   ```

   Replace `username` and `password` with your PostgreSQL credentials. Create the database if it does not exist:

   ```sql
   CREATE DATABASE fastapi_products;
   ```

4. Start the backend server:

   ```bash
   uvicorn main:app --reload
   ```

   The API will be available at `http://localhost:8000`. Interactive docs are at `http://localhost:8000/docs`.

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install Node dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:5173` (or the next available port).

---

## API Reference

All endpoints are served at `http://localhost:8000`.

### GET /products

Returns a list of all products.

**Response:** Array of product objects.

### GET /products/{product_id}

Returns a single product by its ID.

**Path parameter:** `product_id` (integer)

### POST /products

Creates a new product.

**Request body:**

```json
{
  "id": 1,
  "name": "Widget",
  "description": "A useful widget",
  "price": 29.99,
  "quantity": 100
}
```

### PUT /products?product_id={id}

Updates an existing product.

**Query parameter:** `product_id` (integer)

**Request body:** Same structure as POST.

### DELETE /products?product_id={id}

Deletes a product by its ID.

**Query parameter:** `product_id` (integer)

---

## Database Schema

The application uses a single `product` table:

| Column      | Type    | Constraints |
| ----------- | ------- | ----------- |
| id          | Integer | Primary key |
| name        | String  |             |
| description | String  |             |
| price       | Float   |             |
| quantity    | Integer |             |

The table is created automatically on server startup via SQLAlchemy's `create_all`.

---

## License

This project is for personal/educational use.
