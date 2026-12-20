const products = [
    {
        name: "Шорты",
        price: 8500,
        image: "assets/images/products/image3.webp"
    },
    {
        name: "Худи",
        price: 6700,
        image: "assets/images/products/image4.webp"
    }
];

const catalogProducts = [
    {
        name: "Футболка",
        price: 2500,
        image: "assets/images/products/image1.webp"
    },
    {
        name: "Джинсы",
        price: 5900,
        image: "assets/images/products/image2.webp"
    },
    {
        name: "Шорты",
        price: 8500,
        image: "assets/images/products/image3.webp"
    },
    {
        name: "Худи",
        price: 6700,
        image: "assets/images/products/image4.webp"
    }
];

const catalogContainer = document.querySelector("#catalog-products");
const searchInput = document.querySelector("#search");
const sortSelect = document.querySelector("#sort");
const orderForm = document.querySelector("#order-form");

function createCatalogCard(product) {
    const card = document.createElement("article");
    card.classList.add("catalog-card");

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = product.price + " ₽";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Удалить";
    deleteButton.type = "button";

    deleteButton.addEventListener("click", function() {
        const index = catalogProducts.indexOf(product);

        if (index !== -1) {
            catalogProducts.splice(index, 1);
            updateCatalog();
        }
    });

    const info = document.createElement("div");
    info.classList.add("catalog-card__info");

    info.append(title, price, deleteButton);
    card.append(image, info);
    catalogContainer.append(card);
}

function renderCatalog() {
    catalogContainer.textContent = "";

    catalogProducts.forEach(function(product) {
        createCatalogCard(product);
    });
}

function updateCatalog() {
    const searchValue = searchInput.value.toLowerCase();

    let filteredProducts = catalogProducts.filter(function(product) {
        return product.name.toLowerCase().includes(searchValue);
    });

    if (sortSelect.value === "ascending") {
        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });
    } else if (sortSelect.value === "descending") {
        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });
    }

    catalogContainer.textContent = "";

    filteredProducts.forEach(function(product) {
        createCatalogCard(product);
    });
}

renderCatalog();

searchInput.addEventListener("input", updateCatalog);
sortSelect.addEventListener("change", updateCatalog);

// Добавление товаров в бестселлеры

const productsContainer = document.querySelector("#products");
const showMoreButton = document.querySelector("#show-more");

function createProductCard(product) {
    const card = document.createElement("article");
    card.classList.add("product-card");

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = product.price + " ₽";

    const info = document.createElement("div");
    info.classList.add("product-card__info");

    info.append(title, price);
    card.append(image, info);
    productsContainer.append(card);
}

showMoreButton.addEventListener("click", function() {
    products.forEach(function(product) {
        createProductCard(product);
    });

    showMoreButton.remove();
});

// Оформление заказа

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const address = document.querySelector("#address").value.trim();
    const quantity = Number(document.querySelector("#quantity").value);
    const agreement = document.querySelector("#agreement").checked;

    if (name.length < 2) {
        alert("Введите имя (минимум 2 символа)");
    } else if (!email.includes("@") || !email.includes(".")) {
        alert("Введите корректный email");
    } else if (phone.length < 5) {
        alert("Введите корректный телефон");
    } else if (address.length < 5) {
        alert("Введите корректный адрес");
    } else if (quantity < 1 || quantity > 10 || !Number.isInteger(quantity)) {
        alert("Количество товаров должно быть от 1 до 10");
    } else if (!agreement) {
        alert("Необходимо согласиться на обработку персональных данных");
    } else {
        alert("Спасибо! Ваш заказ оформлен.");
        orderForm.reset();
    }
});

const agreementCheckbox = document.querySelector("#agreement");
const submitButton = orderForm.querySelector('button[type="submit"]');

submitButton.disabled = true;

agreementCheckbox.addEventListener("change", function() {
    submitButton.disabled = !agreementCheckbox.checked;
});

// Подсветка строк таблицы

const tableRows = document.querySelectorAll("#products-table tbody tr");

tableRows.forEach(function(row) {
    row.addEventListener("mouseover", function() {
        row.classList.add("highlighted");
    });

    row.addEventListener("mouseout", function() {
        row.classList.remove("highlighted");
    });
});
