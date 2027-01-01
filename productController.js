const productRepository = require('../repositories/productRepository');

function getProducts(req, res) {
  // Read query parameters from the request URL.
  const filters = {
    search: req.query.search,
    category: req.query.category,
    minPrice: req.query.minPrice,
    maxPrice: req.query.maxPrice,
    inStock: req.query.inStock,
    sortBy: req.query.sortBy,
    order: req.query.order,
    page: req.query.page,
    limit: req.query.limit
  };

  const result = productRepository.findProducts(filters);
  res.json({
    success: true,
    total: result.total,
    page: result.page,
    limit: result.limit,
    totalPages: result.totalPages,
    data: result.data
  });
}

function getCategories(req, res) {
  res.json({ success: true, data: productRepository.getCategories() });
}

module.exports = { getProducts, getCategories };
