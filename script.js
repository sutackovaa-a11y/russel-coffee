
// Товары
const products = [
    {
        id: "cappuccino",
        name: "Капучино",
        category: "coffee",
        description: "Нежный кофе с воздушной молочной пеной.",
        price: 250,
        image: "images/cappuccino.jpg"
    },
    {
        id: "raf",
        name: "Раф",
        category: "coffee",
        description: "Мягкий сливочный вкус и аромат кофе.",
        price: 300,
        image: "images/raf.jpg"
    },
    {
        id: "latte",
        name: "Латте",
        category: "coffee",
        description: "Кофе с молоком и нежной пенкой.",
        price: 280,
        image: "images/latte.jpeg"
    },
    {
        id: "americano",
        name: "Американо",
        category: "coffee",
        description: "Классический кофе с насыщенным вкусом.",
        price: 200,
        image: "images/americano.jpeg"
    },
    {
        id: "matcha-latte",
        name: "Матча-латте",
        category: "matcha",
        description: "Нежный напиток на основе японского чая матча.",
        price: 280,
        image: "images/matcha.jpg"
    },
    {
        id: "berry-tea",
        name: "Ягодный чай",
        category: "matcha",
        description: "Ароматный чай с ягодным вкусом.",
        price: 230,
        image: "images/berry-tea.jpeg"
    },
    {
        id: "cheesecake",
        name: "Чизкейк",
        category: "dessert",
        description: "Нежный десерт с мягкой сливочной текстурой.",
        price: 250,
        image: "images/cheesecake.jpeg"
    },
    {
        id: "muffin",
        name: "Маффин",
        category: "dessert",
        description: "Вкусная выпечка к любимому напитку.",
        price: 180,
        image: "images/muffin.jpeg"
    },
    {
        id: "fondant",
        name: "Шоколадный фондан с мороженым",
        category: "dessert",
        description: "Нежный шоколадный десерт с жидкой начинкой и мороженым.",
        price: 180,
        image: "images/fondan.jpeg"
    },
    {
        id: "macarons",
        name: "Французские макаруны",
        category: "dessert",
        description: "Воздушные миндальные пирожные с нежной кремовой начинкой.",
        price: 180,
        image: "images/macarons.jpeg"
    },
    {
        id: "panna-cotta",
        name: "Панна-котта с малиной",
        category: "dessert",
        description: "Нежный сливочный десерт с малиновым соусом.",
        price: 180,
        image: "images/ponna-cotta.jpeg"
    },
    {
        id: "ice-cream",
        name: "Мороженое ассорти",
        category: "dessert",
        description: "Три любимых вкуса мороженого в одной порции.",
        price: 180,
        image: "images/ice-cream.jpeg"
    },
    {
        id: "tiramisu",
        name: "Тирамису",
        category: "dessert",
        description: "Нежный итальянский десерт с кофейным вкусом и сливочным кремом.",
        price: 180,
        image: "images/tiramisu.jpeg"
    }
];


// Элементы страницы
const menuList = document.querySelector("#menuList");
const menuSearch = document.querySelector("#menuSearch");
const filterButtons = document.querySelectorAll(".menu-filter");

const favoritesToggle = document.querySelector("#favoritesToggle");
const cartToggle = document.querySelector("#cartToggle");

const favoritesDialog = document.querySelector("#favoritesDialog");
const cartDialog = document.querySelector("#cartDialog");

const ordersToggle = document.querySelector("#ordersToggle");
const ordersDialog = document.querySelector("#ordersDialog");


const favoritesList = document.querySelector("#favoritesList");
const cartItems = document.querySelector("#cartItems");

const activeOrders = document.querySelector("#activeOrders");
const orderHistory = document.querySelector("#orderHistory");


const favoritesCount = document.querySelector("#favoritesCount");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");

const orderProducts = document.querySelector("#orderProducts");
const contactForm = document.querySelector("#contactForm");

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const checkoutButton = document.querySelector(".cart-order-button");

// Сохранённые данные
function getSavedData(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

let favorites = getSavedData("russelFavorites").filter((id) =>
    products.some((product) => product.id === id)
);

let cart = getSavedData("russelCart")
    .filter((item) =>
        item &&
        products.some((product) => product.id === item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );

let orders = getSavedData("russelOrders");

let selectedCategory = "all";
let selectedPayment = "Наличными при получении";

// Цена
function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " ₽";
}

// Поиск товара
function findProduct(productId) {
    return products.find((product) => product.id === productId);
}

// Количество товара в корзине
function getQuantity(productId) {
    const item = cart.find((product) => product.id === productId);
    return item ? item.quantity : 0;
}

// Подсчет корзины
function getCartCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
    return cart.reduce((sum, item) => {
        const product = findProduct(item.id);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);
}

// Корзина и избранное
function saveData() {
    try {
        localStorage.setItem("russelFavorites", JSON.stringify(favorites));
        localStorage.setItem("russelCart", JSON.stringify(cart));
    } catch {
        alert("Не удалось сохранить данные в браузере.");
    }
}

// Цифры в шапке
function updateCounts() {
    if (favoritesCount) favoritesCount.textContent = favorites.length;
    if (cartCount) cartCount.textContent = getCartCount();
}

// Сердечки на карточках
function updateFavoriteButtons() {
    document.querySelectorAll(".favorite-button[data-id]").forEach((button) => {
        const active = favorites.includes(button.dataset.id);

        button.classList.toggle("is-favorite", active);
        button.setAttribute("aria-pressed", String(active));

        button.innerHTML = active
            ? '<span class="favorite-icon">♥</span> В избранном'
            : '<span class="favorite-icon">♡</span> В избранное';
    });
}


// Кнопки корзины в популярных товарах
function updatePopularCartButtons() {
    document.querySelectorAll(".popular-card .cart-button[data-id]").forEach((button) => {
        const quantity = getQuantity(button.dataset.id);
        button.textContent = quantity ? `В корзине: ${quantity}` : "В корзину";
        button.classList.toggle("is-in-cart", quantity > 0);
    });
}

// Обновление корзины и избранного
function updatePage() {
    updateCounts();
    updateFavoriteButtons();
    updatePopularCartButtons();
}

// Счетчик колличества в карточке меню
function getMenuCartControl(product) {
    const quantity = getQuantity(product.id);

    if (quantity === 0) {
        return `
            <button type="button" class="cart-button" data-cart-add="${product.id}">
                В корзину
            </button>
        `;
    }

    return `
        <div class="cart-stepper" aria-label="Количество: ${quantity}">
            <button type="button" data-cart-minus="${product.id}" aria-label="Уменьшить количество">−</button>
            <span>${quantity}</span>
            <button type="button" data-cart-plus="${product.id}" aria-label="Увеличить количество">+</button>
        </div>
    `;
}

// Отображение товаров в меню
function renderMenu() {
    if (!menuList) return;

    const searchText = menuSearch ? menuSearch.value.trim().toLowerCase() : "";

    const filteredProducts = products.filter((product) => {
        const categoryMatches =
            selectedCategory === "all" || product.category === selectedCategory;

        const searchMatches =
            product.name.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        return categoryMatches && searchMatches;
    });

    menuList.innerHTML = "";

    if (filteredProducts.length === 0) {
        menuList.innerHTML = "<p>По вашему запросу ничего не найдено.</p>";
        return;
    }

    filteredProducts.forEach((product) => {
        const card = document.createElement("article");
        card.className = "menu-card";
        card.dataset.category = product.category;

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="${product.id}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <span class="product-price">${formatPrice(product.price)}</span>

            <div class="popular-actions">
                <button
                    type="button"
                    class="favorite-button"
                    data-id="${product.id}"
                    aria-label="Добавить ${product.name} в избранное"
                >
                    ♡ В избранное
                </button>

                ${getMenuCartControl(product)}
            </div>
        `;

        menuList.appendChild(card);
    });

    updateFavoriteButtons();
}

// Добавление и удаление из избранного
function toggleFavorite(productId) {
    if (favorites.includes(productId)) {
        favorites = favorites.filter((id) => id !== productId);
    } else {
        favorites.push(productId);
    }

    saveData();
    renderFavorites();
    updatePage();
}

// Список избранного
function renderFavorites() {
    if (!favoritesList) return;

    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
        favoritesList.innerHTML = `
            <p>Пока нет избранных товаров.</p>
            <p>Добавьте понравившиеся позиции из меню.</p>
        `;
        return;
    }

    favorites.forEach((productId) => {
        const product = findProduct(productId);
        if (!product) return;

        const item = document.createElement("article");
        item.className = "favorite-item";

        item.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="favorite-info">
                <strong>${product.name}</strong>
                <p>${formatPrice(product.price)}</p>

                <div class="favorite-actions">
                    <button
                        type="button"
                        class="cart-button"
                        data-add-cart="${product.id}"
                    >
                        В корзину
                    </button>

                    <button
                        type="button"
                        class="favorite-remove-button"
                        data-remove-favorite="${product.id}"
                    >
                        Убрать
                    </button>

                    <span class="favorite-heart" aria-label="В избранном">♥</span>
                </div>
            </div>
        `;

        favoritesList.appendChild(item);
    });
}

// Список заказов
function renderOrders() {
    if (!activeOrders || !orderHistory) return;

    activeOrders.innerHTML = "";
    orderHistory.innerHTML = "";

    const active = orders.filter((order) =>
        order.status !== "Получен" && order.status !== "Отменён"
    );

    const history = orders.filter((order) =>
        order.status === "Получен" || order.status === "Отменён"
    );

    if (active.length === 0) {
        activeOrders.innerHTML = "<p>Активных заказов пока нет.</p>";
    }

    if (history.length === 0) {
        orderHistory.innerHTML = "<p>История заказов пока пуста.</p>";
    }

    function createOrderCard(order, isActive) {
        const item = document.createElement("article");
        item.className = "order-history-item";

        const productsList = Array.isArray(order.items)
            ? order.items.map((product) =>
                `<li>${product.name} × ${product.quantity} — ${formatPrice(product.price * product.quantity)}</li>`
            ).join("")
            : "";

        item.innerHTML = `
            <div class="order-card-header">
                <h4>Заказ №${order.number}</h4>
               <span class="order-status ${order.status === "Отменён" ? "order-status-cancelled" : order.status === "Получен" ? "order-status-completed" : "order-status-active"}">
    ${order.status}
</span>

            </div>

            <p class="order-date">Дата: ${order.date || "Не указана"}</p>

            <div class="order-card-products">
                <strong>Состав заказа:</strong>
                <ul>${productsList || "<li>Нет данных о товарах</li>"}</ul>
            </div>

            <p>Способ оплаты: ${order.payment || "Не указан"}</p>

            ${order.message ? `<p>Пожелания: ${order.message}</p>` : ""}

            <p class="order-card-total">
                Итого: ${formatPrice(Number(order.total) || 0)}
            </p>

            ${isActive ? `
                <div class="order-card-actions">
                    <button type="button" data-complete-order="${order.number}">
                        Отметить как полученный
                    </button>
                    <button type="button" data-cancel-order="${order.number}">
                        Отменить заказ
                    </button>
                </div>
            ` : ""}
        `;

        return item;
    }

    active.forEach((order) => {
        activeOrders.appendChild(createOrderCard(order, true));
    });

    history.forEach((order) => {
        orderHistory.appendChild(createOrderCard(order, false));
    });
}



// Добавление в корзину
function addToCart(productId) {
    if (!findProduct(productId)) return;

    const item = cart.find((product) => product.id === productId);

    if (item) {
        item.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    saveData();
    renderMenu();
    renderCart();
    updatePage();
}

// Изменение количество товара
function changeQuantity(productId, change) {
    const item = cart.find((product) => product.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter((product) => product.id !== productId);
    }

    saveData();
    renderMenu();
    renderCart();
    updatePage();
}

// Удаление из корзины
function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);

    saveData();
    renderMenu();
    renderCart();
    updatePage();
}

// Содержимое корзины
function renderCart() {
    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Корзина пока пуста.</p>";
        if (cartTotal) cartTotal.textContent = "0 ₽";
        updateOrderProducts();
        return;
    }

    cart.forEach((item) => {
        const product = findProduct(item.id);
        if (!product) return;

        const row = document.createElement("article");
        row.className = "cart-product";

        row.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="cart-product-content">
                <div class="cart-product-info">
                    <div>
                        <div class="cart-product-name">${product.name}</div>
                        <div class="cart-product-price">${formatPrice(product.price)} за шт.</div>
                    </div>

                    <strong class="cart-product-total">
                        ${formatPrice(product.price * item.quantity)}
                    </strong>
                </div>

                <div class="cart-product-controls">
                    <div class="quantity-control">
                        <button
                            type="button"
                            class="quantity-button"
                            data-minus="${product.id}"
                            aria-label="Уменьшить количество"
                        >−</button>

                        <span class="quantity-value">${item.quantity}</span>

                        <button
                            type="button"
                            class="quantity-button"
                            data-plus="${product.id}"
                            aria-label="Увеличить количество"
                        >+</button>
                    </div>

                    <button
                        type="button"
                        class="cart-remove-button"
                        data-remove-cart="${product.id}"
                    >
                        Удалить
                    </button>
                </div>
            </div>
        `;

        cartItems.appendChild(row);
    });

    if (cartTotal) cartTotal.textContent = formatPrice(getCartTotal());
    updateOrderProducts();
}

// Состав заказа
function updateOrderProducts() {
    if (!orderProducts) return;

    orderProducts.innerHTML = "";

    if (cart.length === 0) {
        orderProducts.innerHTML = "<p>Корзина пока пуста.</p>";
        return;
    }

    cart.forEach((item) => {
        const product = findProduct(item.id);
        if (!product) return;

        const row = document.createElement("div");
        row.className = "order-product";

        row.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="order-product-info">
                <strong>${product.name}</strong>
                <p>${formatPrice(product.price)} × ${item.quantity} шт.</p>
            </div>

            <strong class="order-product-total">
                ${formatPrice(product.price * item.quantity)}
            </strong>
        `;

        orderProducts.appendChild(row);
    });

    const total = document.createElement("div");
    total.className = "order-total";
    total.innerHTML = `
        <strong>Сумма заказа</strong>
        <strong>${formatPrice(getCartTotal())}</strong>
    `;

    orderProducts.appendChild(total);
}

// Выбор способа оплаты
function createPaymentOptions() {
    if (!contactForm || document.querySelector("#paymentOptions")) return;

    const block = document.createElement("fieldset");
    block.id = "paymentOptions";

    block.innerHTML = `
        <p class="payment-note">
            Оплата производится при получении заказа в кофейне.
        </p>

        <h3 class="payment-title">Способ оплаты</h3>

        <label class="payment-option">
            <input
                type="radio"
                name="payment"
                value="Наличными при получении"
                checked
            >
            <span>Наличными при получении</span>
        </label>

        <label class="payment-option">
            <input
                type="radio"
                name="payment"
                value="Картой при получении"
            >
            <span>Картой при получении</span>
        </label>
    `;

    const deliveryBlock = document.querySelector(".order-delivery");

    if (deliveryBlock) {
        deliveryBlock.after(block);
    } else if (orderProducts) {
        orderProducts.after(block);
    }

    block.addEventListener("change", (event) => {
        if (event.target.name === "payment") {
            selectedPayment = event.target.value;
        }
    });
}

// Открытие корзины и избранное
if (favoritesToggle && favoritesDialog) {
    favoritesToggle.addEventListener("click", () => {
        renderFavorites();
        favoritesDialog.showModal();
    });
}

if (cartToggle && cartDialog) {
    cartToggle.addEventListener("click", () => {
        renderCart();
        cartDialog.showModal();
    });
}

// Открытие окна «Мои заказы»
const mobileOrdersToggle = document.querySelector(".nav-orders-toggle");

function openOrdersDialog() {
    if (!ordersDialog) return;

    renderOrders();
    ordersDialog.showModal();
}

if (ordersToggle) {
    ordersToggle.addEventListener("click", openOrdersDialog);
}

if (mobileOrdersToggle) {
    mobileOrdersToggle.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");

        openOrdersDialog();
    });
}


 // Изменение статуса заказа
document.addEventListener("click", (event) => {
    const completeButton = event.target.closest("[data-complete-order]");
    const cancelButton = event.target.closest("[data-cancel-order]");

    if (!completeButton && !cancelButton) return;

    const orderNumber = (completeButton || cancelButton).dataset.completeOrder ||
        (completeButton || cancelButton).dataset.cancelOrder;

    const order = orders.find((item) => String(item.number) === String(orderNumber));

    if (!order) return;

    if (completeButton) {
        order.status = "Получен";
    }

    if (cancelButton) {
        if (!confirm("Вы действительно хотите отменить этот заказ?")) return;
        order.status = "Отменён";
    }

    localStorage.setItem("russelOrders", JSON.stringify(orders));
    renderOrders();
});


// Нажатия на кнопки товаров
document.addEventListener("click", (event) => {
    const target = event.target;

    const favoriteButton = target.closest(".favorite-button[data-id]");
    if (favoriteButton) {
        toggleFavorite(favoriteButton.dataset.id);
        return;
    }

    const addButton = target.closest("[data-cart-add], [data-add-cart], .cart-button[data-id]");
    if (addButton) {
        const productId =
            addButton.dataset.cartAdd ||
            addButton.dataset.addCart ||
            addButton.dataset.id;

        addToCart(productId);
        return;
    }

    const plusButton = target.closest("[data-cart-plus], [data-plus]");
    if (plusButton) {
        changeQuantity(plusButton.dataset.cartPlus || plusButton.dataset.plus, 1);
        return;
    }

    const minusButton = target.closest("[data-cart-minus], [data-minus]");
    if (minusButton) {
        changeQuantity(minusButton.dataset.cartMinus || minusButton.dataset.minus, -1);
        return;
    }

    const removeFavoriteButton = target.closest("[data-remove-favorite]");
    if (removeFavoriteButton) {
        const productId = removeFavoriteButton.dataset.removeFavorite;
        const product = findProduct(productId);

        if (!product) return;

        if (!confirm(`Убрать «${product.name}» из избранного?`)) return;

        favorites = favorites.filter((id) => id !== productId);
        saveData();
        renderFavorites();
        updatePage();
        return;
    }

    const removeCartButton = target.closest("[data-remove-cart]");
    if (removeCartButton) {
        const productId = removeCartButton.dataset.removeCart;
        const product = findProduct(productId);

        if (!product) return;

        if (!confirm(`Удалить «${product.name}» из корзины?`)) return;

        removeFromCart(productId);
    }
});

// Категории и поиск товаров
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.filter || "all";

        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        renderMenu();
    });
});

if (menuSearch) {
    menuSearch.addEventListener("input", renderMenu);
}

// Закрытие окон по кнопкам
document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
        const dialog = document.getElementById(button.dataset.closeDialog);
        if (dialog) dialog.close();
    });
});

// Закрытие окон по фону
[favoritesDialog, cartDialog, ordersDialog].forEach((dialog) => {
    if (!dialog) return;

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
});

// Переход к оформление заказа
if (checkoutButton && cartDialog) {
    checkoutButton.addEventListener("click", (event) => {
        if (cart.length === 0) {
            event.preventDefault();
            alert("Сначала добавьте товары в корзину.");
            return;
        }

        renderCart();
        cartDialog.close();
    });
}

// Мобильное мею
if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Закрыть меню" : "Открыть меню"
        );
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Открыть меню");
        });
    });
}

// Проверка заказа
if (contactForm) {
    contactForm.setAttribute("novalidate", "");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nameInput = document.querySelector("#name");
        const phoneInput = document.querySelector("#phone");

        const name = nameInput ? nameInput.value.trim() : "";
        const phone = phoneInput ? phoneInput.value.trim() : "";
        const phoneDigits = phone.replace(/\D/g, "");

        if (!name) {
            alert("Пожалуйста, введите ваше имя.");
            nameInput?.focus();
            return;
        }

        if (phoneDigits.length < 7) {
            alert("Пожалуйста, проверьте контактный номер телефона.");
            phoneInput?.focus();
            return;
        }

        if (cart.length === 0) {
            alert("Корзина пуста. Сначала добавьте товары.");
            return;
        }

        const orderNumber = Date.now().toString().slice(-6);

        const newOrder = {
    number: orderNumber,
    date: new Date().toLocaleString("ru-RU"),
    name: name,
    phone: phone,
    message: document.querySelector("#message")?.value.trim() || "",
    payment: selectedPayment,
    items: cart.map((item) => {
        const product = findProduct(item.id);

        return {
            id: item.id,
            name: product.name,
            price: product.price,
            quantity: item.quantity
        };
    }),
    total: getCartTotal(),
    status: "Принят"
};

orders.unshift(newOrder);
localStorage.setItem("russelOrders", JSON.stringify(orders));
renderOrders();



        alert(
            `Спасибо, ${name}!\n\n` +
            `Ваш предварительный заказ №${orderNumber} сформирован.\n\n` +
            `Сумма заказа: ${formatPrice(getCartTotal())}\n` +
            `Оплата: ${selectedPayment}.\n\n` +
            `Оплата производится при получении заказа в кофейне.`
        );

        // Демонстрация заявки без отправки на сервер
        contactForm.reset();
        cart = [];
        selectedPayment = "Наличными при получении";

        const cashPayment = document.querySelector(
            'input[name="payment"][value="Наличными при получении"]'
        );

        if (cashPayment) cashPayment.checked = true;

        saveData();
        renderMenu();
        renderCart();
        renderFavorites();
        updatePage();
    });
}

// Загрузка сохранённых товаров
createPaymentOptions();
renderMenu();
renderFavorites();
renderCart();
updatePage();