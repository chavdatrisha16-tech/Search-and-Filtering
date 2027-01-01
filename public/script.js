const $ = id => document.getElementById(id);
let page = 1, totalPages = 1, timer;

async function loadProducts() {
  const params = new URLSearchParams({
    page,
    limit: $('limit').value,
    sortBy: $('sortBy').value,
    order: $('order').value
  });
  ['search', 'category', 'minPrice', 'maxPrice', 'inStock'].forEach(key => {
    if ($(key).value.trim()) params.set(key, $(key).value.trim());
  });

  try {
    const response = await fetch(`/api/products?${params}`);
    const result = await response.json();
    $('products').innerHTML = '';

    if (!result.data.length) {
      $('products').innerHTML = '<tr><td colspan="5">No products found.</td></tr>';
    } else {
      result.data.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `<td>${item.id}</td><td>${item.name}</td><td>${item.category}</td><td>₹${item.price}</td><td><span class="status ${item.inStock ? 'yes' : 'no'}">${item.inStock ? 'In stock' : 'Out of stock'}</span></td>`;
        $('products').appendChild(row);
      });
    }
    totalPages = Math.max(1, result.totalPages);
    $('summary').textContent = `${result.total} products found`;
    $('pageInfo').textContent = `Page ${page} of ${totalPages}`;
    $('prev').disabled = page <= 1;
    $('next').disabled = page >= totalPages;
  } catch (error) {
    $('summary').textContent = 'Unable to load products. Check that the server is running.';
  }
}

function resetToFirstPage() { page = 1; loadProducts(); }
$('search').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(resetToFirstPage, 250); });
['category','minPrice','maxPrice','inStock','sortBy','order','limit'].forEach(id => $(id).addEventListener('change', resetToFirstPage));
$('reset').addEventListener('click', () => {
  ['search','category','minPrice','maxPrice','inStock'].forEach(id => $(id).value = '');
  $('sortBy').value = 'id'; $('order').value = 'asc'; $('limit').value = '20';
  resetToFirstPage();
});
$('prev').addEventListener('click', () => { if (page > 1) { page--; loadProducts(); } });
$('next').addEventListener('click', () => { if (page < totalPages) { page++; loadProducts(); } });
loadProducts();
