const products = [
  { name: "Phone", category: "electronics", price: 300, rating: 4.5 },
  { name: "Shirt", category: "fashion", price: 40, rating: 4.0 },
  { name: "Laptop", category: "electronics", price: 1000, rating: 5.0 },
  { name: "Shoes", category: "fashion", price: 80, rating: 3.8 },
  { name: "Lamp", category: "home", price: 60, rating: 4.3 },
  { name: "Headphones", category: "electronics", price: 150, rating: 4.7 },
  { name: "Curtains", category: "home", price: 120, rating: 4.1 },
  { name: "Dress", category: "fashion", price: 90, rating: 4.6 },
];

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortFilter").value;
  let filtered = [...products];

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sort === "priceLow") filtered.sort((a, b) => a.price - b.price);
  if (sort === "priceHigh") filtered.sort((a, b) => b.price - a.price);
  if (sort === "ratingHigh") filtered.sort((a, b) => b.rating - a.rating);

  displayProducts(filtered);
}

function displayProducts(list) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.innerHTML = `<h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>
      <p>Rating: ⭐ ${p.rating}</p><hr>`;
    container.appendChild(card);
  });
}

window.onload = () => filterProducts();
