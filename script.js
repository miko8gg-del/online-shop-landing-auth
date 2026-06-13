const products = [
  {
    id: 1,
    title: "Wireless Headphones Pro",
    category: "electronics",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 2,
    title: "Smart Watch Series 8",
    category: "electronics",
    price: 349.00,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
  },
  {
    id: 3,
    title: "Minimalist Backpack",
    category: "accessories",
    price: 79.50,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  },
  {
    id: 4,
    title: "Classic Sunglasses",
    category: "accessories",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 5,
    title: "Running Sneakers",
    category: "clothing",
    price: 189.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 6,
    title: "Leather Wallet",
    category: "accessories",
    price: 59.00,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500"
  },
  {
    id: 7,
    title: "Mechanical Keyboard",
    category: "electronics",
    price: 219.00,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500"
  },
  {
    id: 8,
    title: "Cotton T-Shirt",
    category: "clothing",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 9,
    title: "Ceramic Mug",
    category: "home",
    price: 14.50,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500"
  },
  {
    id: 10,
    title: "Scented Candle",
    category: "home",
    price: 22.00,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500"
  },
  {
    id: 11,
    title: "Power Bank 20000mAh",
    category: "electronics",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1609592806596-b43a2e4c7c43?w=500"
  },
  {
    id: 12,
    title: "Slim Fit Jeans",
    category: "clothing",
    price: 89.00,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
  }
];

const productsContainer = document.getElementById("products-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.querySelector(".search-bar input");

const wishlistBtn = document.querySelectorAll(".badge-btn")[0];
const cartBtn = document.querySelectorAll(".badge-btn")[1];

let wishlist = [];
let cart = [];
let currentCategory = "all";

function renderProducts(items) {
  productsContainer.innerHTML = "";

  items.forEach(product => {
    const isFavorite = wishlist.includes(product.id);

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="image-container">
        <img src="${product.image}" alt="${product.title}" class="product-image">
        <button class="wishlist-btn ${isFavorite ? "active" : ""}" data-id="${product.id}">
          <i class="fa-solid fa-heart"></i>
        </button>
      </div>

      <div class="product-info">
        <div class="product-category">${product.category}</div>

        <div class="product-title">
          ${product.title}
        </div>

        <div class="product-footer">
          <span class="product-price">
            $${product.price.toFixed(2)}
          </span>

          <button class="add-to-cart-btn" data-id="${product.id}">
            <i class="fa-solid fa-cart-shopping"></i>
            Add to cart
          </button>
        </div>
      </div>
    `;

    productsContainer.appendChild(card);
  });

  addEventListeners();
}

function addEventListeners() {
  document.querySelectorAll(".wishlist-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);

      if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
      } else {
        wishlist.push(id);
      }

      updateCounters();
      filterAndRender();
    });
  });

  document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);

      cart.push(id);

      updateCounters();

      btn.innerHTML = `
        <i class="fa-solid fa-check"></i>
        Added
      `;

      setTimeout(() => {
        btn.innerHTML = `
          <i class="fa-solid fa-cart-shopping"></i>
          Add to cart
        `;
      }, 1000);
    });
  });
}

function updateCounters() {
  wishlistBtn.setAttribute("data-badge", wishlist.length);
  cartBtn.setAttribute("data-badge", cart.length);
}

function filterAndRender() {
  const searchText = searchInput.value.toLowerCase();

  let filtered = products;

  if (currentCategory !== "all") {
    filtered = filtered.filter(
      product => product.category === currentCategory
    );
  }

  filtered = filtered.filter(product =>
    product.title.toLowerCase().includes(searchText)
  );

  renderProducts(filtered);
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    currentCategory = button.dataset.category;

    filterAndRender();
  });
});

searchInput.addEventListener("input", filterAndRender);

renderProducts(products);
updateCounters();