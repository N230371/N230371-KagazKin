//* header started
const menuToggle = document.getElementById("menuToggle");

const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  const isOpen = navbar.classList.toggle("active");

  updateMenuButton(isOpen);
});

// update hamburger icon
function updateMenuButton(isOpen) {
  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );

  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
}

// close menu
function closeMenu() {
  navbar.classList.remove("active");

  updateMenuButton(false);
}

// close menu when a navigation link is clicked
const navLinks = navbar.querySelectorAll("a");

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// close menu when escape key is pressed
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// theme toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeToggle.innerHTML = isDark
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';

  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme",
  );
});

//* header ended

//* hero section greeting
const greeting = document.querySelector(".hero-greeting");

function updateGreeting() {
  const currentHour = new Date().getHours();

  let message;

  if (currentHour < 12) {
    message = "Good Morning! Begin with a fresh page.";
  } else if (currentHour < 17) {
    message = "Good Afternoon! Make time your thoughts.";
  } else {
    message = "Good evening! Unwind with your thoughts.";
  }

  greeting.innerText = message;
}

updateGreeting();


//* our collection(products)

const productContainer = document.getElementById("productContainer");

let products = [];

// Get products from JSON file
async function loadProducts() {
  try {
    const response = await fetch("../data/products.json");

    products = await response.json();

    displayProducts(products);
  } catch (error) {
    console.error("Unable to load products:", error);
    productContainer.textContent = "Products could not be loaded.";
  }
}

// Display product cards
function displayProducts(productList) {
  productContainer.innerHTML = "";

  productList.forEach((product) => {
    const productCard = document.createElement("div");

    productCard.classList.add("product-card");

    productCard.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.alt}">
      </div>

      <div class="product-info">
        <p class="product-category">
          ${product.category}
        </p>

        <h3>${product.name}</h3>

        <p class="product-description">
          ${product.description}
        </p>

        <div class="product-bottom">
          <span class="product-price">
            ₹${product.price}
          </span>

          <button class="add-cart-btn">
            Add to Cart
          </button>
        </div>
      </div>
    `;

    productContainer.appendChild(productCard);
  });
}

// Load products when page loads
loadProducts();


const filterButtons = document.querySelectorAll(".filter-btn");

// Add click event to every filter button
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Get selected category
    const selectedCategory = button.dataset.category;

    // Remove active class from all buttons
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    // Add active class to clicked button
    button.classList.add("active");

    // Filter products
    if (selectedCategory === "all") {
      displayProducts(products);
    } else {
      const filteredProducts = products.filter((product) => {
        return product.category === selectedCategory;
      });

      displayProducts(filteredProducts);
    }
  });
});
