function searchProducts() {
    let search = document.getElementById("search").value.toLowerCase();
    let products = document.querySelectorAll(".products > div");
    products.forEach(function(product) {
        let name = product.querySelector("h3").innerText.toLowerCase();

        if (name.includes(search)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
        });
    }

let count = 0;
let total = 0;

function addToCart(price) {
    count++;
    total = total + price;

    document.getElementById("cartCount").innerText = count;
    document.getElementById("totalPrice").innerText = total;
}

function resetCart() {
    count = 0;
    total = 0;

    document.getElementById("cartCount").innerText = count;
    document.getElementById("totalPrice").innerText = total;
}
