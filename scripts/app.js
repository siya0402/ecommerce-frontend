const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

const productGrid = document.getElementById("productGrid");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const cartCount = document.getElementById("cartCount");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
cartCount.textContent = cart.length;

fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(products => {
        loading.style.display = "none";

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.image}">
                <h3>${product.title}</h3>
                <p>₹ ${product.price}</p>
                <button>View Details</button>
            `;

            card.querySelector("button").onclick = () => {
                window.location.href = `product.html?id=${product.id}`;
            };

            productGrid.appendChild(card);
        });
    })
    .catch(() => {
        loading.style.display = "none";
        error.textContent = "Failed to load products";
    });
