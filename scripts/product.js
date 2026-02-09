const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const cartCount = document.getElementById("cartCount");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cartCount.textContent = cart.length;

fetch(`https://fakestoreapi.com/products/${id}`)
    .then(res => res.json())
    .then(product => {
        document.getElementById("productImg").src = product.image;
        document.getElementById("title").textContent = product.title;
        document.getElementById("price").textContent = `₹ ${product.price}`;
        document.getElementById("desc").textContent = product.description;

        document.getElementById("addCart").onclick = () => {
            cart.push(product);
            localStorage.setItem("cart", JSON.stringify(cart));
            cartCount.textContent = cart.length;
            alert("Added to cart!");
        };
    });
