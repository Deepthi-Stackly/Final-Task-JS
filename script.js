const apiURL = "https://fakestoreapi.com/products";

let products = [];
let cart = [];
let productsLoaded = false;

const productContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartCount = document.getElementById("cartCount");
const cartContainer = document.getElementById("cart");
const statsContainer = document.getElementById("stats");
const loading = document.getElementById("loading");

// ================= FETCH PRODUCTS =================
fetch(apiURL)
    .then((response) => response.json())
    .then((data) => {

        console.log("===== PRODUCTS FROM API =====");
        console.table(data);

        products = data;
        productsLoaded = true;

        // Demonstrate array operations
        console.log("===== MAP =====");
        console.log(products.map(p => p.title));

        console.log("===== FILTER (Electronics) =====");
        console.table(
            products.filter(p => p.category === "electronics")
        );

        console.log("===== FIND (ID = 1) =====");
        console.log(
            products.find(p => p.id === 1)
        );

        console.log("===== REDUCE (Total Price) =====");
        console.log(
            products.reduce((sum, p) => sum + p.price, 0)
        );

        console.log("===== SORT (Low to High) =====");
        console.table(
            [...products].sort((a, b) => a.price - b.price)
        );

        displayProducts(products);
        showStatistics(products);
        updateCart();
    })
    .catch((error) => {
        console.error(error);
        loading.innerText = "Failed to Load Products";
    })
    .finally(() => {
        if (productsLoaded) {
            loading.innerText = "Products Loaded Successfully";
        }
    });

// ================= DISPLAY =================
function displayProducts(productList) {

    console.log("Displaying Products:");
    console.table(productList);

    productContainer.innerHTML = "";

    if (productList.length === 0) {
        productContainer.innerHTML =
            "<p>No products found.</p>";
        return;
    }

    productList.forEach((product) => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.image}" width="120">
            <h3>${product.title}</h3>
            <p>$${product.price}</p>
            <p>${product.category}</p>
            <p>Rating: ${product.rating.rate}</p>

            <button onclick="addToCart(${product.id})">
                Add To Cart
            </button>
        `;

        productContainer.append(card);
    });
}

// ================= FILTER =================
function filterProducts() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;

    let filteredProducts = products;

    // Filter by category
    if (category !== "all") {
        filteredProducts = filteredProducts.filter(
            (product) => product.category === category
        );
    }

    // Filter by search
    if (searchValue !== "") {
        filteredProducts = filteredProducts.filter(
            (product) =>
                product.title.toLowerCase().includes(searchValue) ||
                product.category.toLowerCase().includes(searchValue)
        );
    }

    console.log("Filtered Products:");
    console.table(filteredProducts);

    // Update product cards
    displayProducts(filteredProducts);

    // Update statistics based on filtered data
    showStatistics(filteredProducts);
}
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
// ================= STATISTICS =================
function showStatistics(data) {

    // Handle empty results
    if (data.length === 0) {
        statsContainer.innerHTML = `
            <div class="stat-card">
                <h3>Total Products</h3>
                <p>0</p>
            </div>

            <div class="stat-card">
                <h3>Average Price</h3>
                <p>$0.00</p>
            </div>

            <div class="stat-card">
                <h3>Highest Price Product</h3>
                <p>N/A</p>
            </div>

            <div class="stat-card">
                <h3>Lowest Price Product</h3>
                <p>N/A</p>
            </div>
        `;
        return;
    }

    const totalProducts = data.length;

    const totalPrice = data.reduce(
        (sum, product) => sum + product.price,
        0
    );

    const averagePrice = (totalPrice / totalProducts).toFixed(2);

    const sortedProducts = [...data].sort(
        (a, b) => a.price - b.price
    );

    const lowestPriceProduct = sortedProducts[0];
    const highestPriceProduct =
        sortedProducts[sortedProducts.length - 1];

    console.log("Total Products:", totalProducts);
    console.log("Average Price:", averagePrice);
    console.log("Highest Price Product:", highestPriceProduct);
    console.log("Lowest Price Product:", lowestPriceProduct);

    statsContainer.innerHTML = `
        <div class="stat-card">
            <h3>Total Products</h3>
            <p>${totalProducts}</p>
        </div>

        <div class="stat-card">
            <h3>Average Price</h3>
            <p>$ ${averagePrice}</p>
        </div>

        <div class="stat-card">
            <h3>Highest Price Product</h3>
            <p>$ ${highestPriceProduct.price.toFixed(2)}</p>
        </div>

        <div class="stat-card">
            <h3>Lowest Price Product</h3>
            <p>$ ${lowestPriceProduct.price.toFixed(2)}</p>
        </div>
    `;
}
// ================= ADD CART =================
function addToCart(id) {

    const product =
        products.find(
            p => p.id === id
        );

    console.log("Found Product:");
    console.log(product);

    cart.push(product);

    console.log("Cart After Push:");
    console.table(cart);

    updateCart();
}

// ================= REMOVE CART =================
function removeFromCart(id) {

    let removed = false;

    cart = cart.filter(item => {

        if (
            item.id === id &&
            removed === false
        ) {
            removed = true;
            return false;
        }

        return true;
    });

    console.log("Cart After Remove:");
    console.table(cart);

    updateCart();
}

// ================= UPDATE CART =================
function updateCart() {

    cartCount.innerText =
        cart.length;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML =
            "<p>Cart is empty.</p>";

        return;
    }

    let total = 0;

    cart.forEach(item => {

        total += item.price;

        const div =
            document.createElement("div");

        div.innerHTML = `
            ${item.title}
            - $${item.price}

            <button
                onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        cartContainer.append(div);
    });

    console.log("Cart Total:", total);

    const totalDiv =
        document.createElement("h3");

    totalDiv.innerText =
        "Total: $" + total.toFixed(2);

    cartContainer.append(totalDiv);
}