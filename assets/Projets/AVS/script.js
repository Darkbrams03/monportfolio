let quantity = 0;
let cart = [];

function increaseQuantity() {
    quantity++;
    document.getElementById("quantity").textContent = quantity;
}

function decreaseQuantity() {
    if (quantity > 0) {
        quantity--;
        document.getElementById("quantity").textContent = quantity;
    }
}

function addToCart() {
    if (quantity > 0) {
        cart.push({ name: "Manuel scolaire CE2", price: 6000, quantity });
        alert("Produit ajouté au panier !");
        quantity = 0;
        document.getElementById("quantity").textContent = quantity;
    } else {
        alert("Veuillez sélectionner une quantité !");
    }
}
