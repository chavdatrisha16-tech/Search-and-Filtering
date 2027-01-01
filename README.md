# Search and Filtering REST API

This project demonstrates a layered Node.js and Express REST API with repository and controller files. It supports combined search, filtering, sorting and pagination over 500 sample product records.

## Project structure
- `server.js` — creates the Express server and mounts routes
- `routes/productRoutes.js` — defines product API endpoints
- `controllers/productController.js` — reads query parameters and sends JSON responses
- `repositories/productRepository.js` — stores sample data and applies search, filters, sorting and pagination
- `public/` — browser interface

## Run the project
1. Install Node.js.
2. Open the project folder in VS Code.
3. Open Terminal and run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## API
`GET /api/products`

Supported query parameters:
- `search` — search product name or category
- `category` — exact category filter
- `minPrice` and `maxPrice` — price range
- `inStock` — `true` or `false`
- `sortBy` — `id`, `name`, `category` or `price`
- `order` — `asc` or `desc`
- `page` and `limit` — pagination

Example:
`/api/products?search=product&category=Books&minPrice=100&maxPrice=3000&inStock=true&sortBy=price&order=asc&page=1&limit=20`

Categories endpoint: `GET /api/products/categories`

The sample records are generated in memory; no database or environment file is required.
