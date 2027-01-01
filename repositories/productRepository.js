// In-memory sample data: 500 products, so filtering can be tested on hundreds of rows.
const categories = ['Electronics', 'Books', 'Clothing', 'Home', 'Sports'];

const products = Array.from({ length: 500 }, (_, index) => {
  const id = index + 1;
  return {
    id,
    name: `Product ${id}`,
    category: categories[index % categories.length],
    price: 100 + ((id * 37) % 4900),
    inStock: id % 4 !== 0
  };
});

function findProducts(filters = {}) {
  let result = [...products];

  const search = String(filters.search || '').trim().toLowerCase();
  const category = String(filters.category || '').trim().toLowerCase();
  const minPrice = filters.minPrice === undefined ? null : Number(filters.minPrice);
  const maxPrice = filters.maxPrice === undefined ? null : Number(filters.maxPrice);
  const inStock = filters.inStock;

  // SEARCH: match product name or category.
  if (search) {
    result = result.filter(product =>
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    );
  }

  // FILTER: category, minimum price, maximum price and stock status.
  if (category) {
    result = result.filter(product => product.category.toLowerCase() === category);
  }
  if (minPrice !== null && Number.isFinite(minPrice)) {
    result = result.filter(product => product.price >= minPrice);
  }
  if (maxPrice !== null && Number.isFinite(maxPrice)) {
    result = result.filter(product => product.price <= maxPrice);
  }
  if (inStock === 'true' || inStock === 'false') {
    result = result.filter(product => product.inStock === (inStock === 'true'));
  }

  // SORT: allow only known fields to avoid arbitrary property sorting.
  const allowedSortFields = ['id', 'name', 'category', 'price'];
  const sortBy = allowedSortFields.includes(filters.sortBy) ? filters.sortBy : 'id';
  const order = String(filters.order || 'asc').toLowerCase() === 'desc' ? 'desc' : 'asc';

  result.sort((a, b) => {
    const left = a[sortBy];
    const right = b[sortBy];
    const comparison = typeof left === 'string'
      ? left.localeCompare(right)
      : left - right;
    return order === 'asc' ? comparison : -comparison;
  });

  // PAGINATION: return only the requested page.
  const total = result.length;
  const page = Math.max(1, parseInt(filters.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(filters.limit, 10) || 20));
  const startIndex = (page - 1) * limit;

  return {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    data: result.slice(startIndex, startIndex + limit)
  };
}

function getCategories() {
  return categories;
}

module.exports = { findProducts, getCategories };
