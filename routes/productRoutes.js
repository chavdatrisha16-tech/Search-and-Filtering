const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Example: /api/products?search=phone&category=Electronics&minPrice=100&maxPrice=5000&sortBy=price&order=asc&page=1&limit=20
router.get('/', productController.getProducts);
router.get('/categories', productController.getCategories);

module.exports = router;
