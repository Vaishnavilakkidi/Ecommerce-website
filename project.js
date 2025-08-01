const products = [
  { name: "Regular White T‑Shirt", category: "Topwear", price: "30", image: "assets/white t-shirt.jpeg" },
  { name: "Beige Short Skirt", category: "Bottomwear", price: "49", image: "assets/short-skirt.jpeg" },
  { name: "Sporty SmartWatch", category: "Watch", price: "99", image: "assets/sporty_smartwatch.jpeg" },
  { name: "Basic Knitted Top", category: "Topwear", price: "29", image: "assets/knitted-top.jpeg" },
  { name: "Black Leather Jacket", category: "Jacket", price: "129", image: "assets/black-jacket.jpeg" },
  { name: "Stylish Pink Trousers", category: "Bottomwear", price: "89", image: "assets/pink-trousers.jpeg" },
];

function displayProducts(items) {
  const container = document.getElementById('products');
  container.innerHTML = '';
  items.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="image-container"><img src="${prod.image}" alt="${prod.name}"></div>
      <h3>${prod.name}</h3>
      <p>Category: ${prod.category}</p>
      <p>Price: $${prod.price}</p>
    `;
    container.appendChild(card);
  });
}

function filterProduct(category) {
  document.querySelectorAll('.button-value').forEach(btn => {
    btn.classList.toggle('active', btn.textContent === category);
  });
  let filtered = (category === 'all')
    ? products
    : products.filter(p => p.category === category);
  const searchTerm = document.getElementById('search-input').value.trim().toLowerCase();
  if (searchTerm) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchTerm)
    );
  }
  displayProducts(filtered);
}

document.getElementById('search-input').addEventListener('input', () => {
  filterProduct(document.querySelector('.button-value.active')?.textContent || 'all');
});

window.onload = () => {
  filterProduct('all');
};
