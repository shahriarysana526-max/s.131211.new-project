const books = [
  {
    id: 1,
    title: "شازده کوچولو",
    author: "آنتوان دوسنت اگزوپری",
    category: "رمان",
    price: 150000,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
    description: "داستانی زیبا درباره دوستی و زندگی."
  },
  {
    id: 2,
    title: "دنیای سوفی",
    author: "یوستین گردر",
    category: "علمی",
    price: 220000,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
    description: "سفری جذاب به دنیای فلسفه."
  },
  {
    id: 3,
    title: "هری پاتر",
    author: "جی کی رولینگ",
    category: "تخیلی",
    price: 300000,
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400",
    description: "ماجرایی جادویی و هیجان‌انگیز."
  },
  {
    id: 4,
    title: "اثر مرکب",
    author: "دارن هاردی",
    category: "روانشناسی",
    price: 180000,
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400",
    description: "درباره تأثیر تصمیم‌های کوچک."
  },
{
    id: 5,
    title: "ملت عشق",
    author: "الیف شافاک",
    category: "رمان",
    price: 250000,
    image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?w=400",
    description: "روایتی داستانی درباره عشق و زندگی."
  },
  {
    id: 6,
    title: "جهان در پوست گردو",
    author: "استیون هاوکینگ",
    category: "علمی",
    price: 280000,
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400",
    description: "نگاهی ساده به مفاهیم علمی جهان."
  }
];

let cart = [];

const bookList = document.getElementById("book-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");

function renderBooks() {
  const search = document.getElementById("search-input").value.toLowerCase();
  const category = document.getElementById("category-filter").value;

  const filteredBooks = books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || book.category === category;

    return matchesSearch && matchesCategory;
  });

  bookList.innerHTML = "";

  filteredBooks.forEach(book => {
    bookList.innerHTML += 
      <div class="book-card">
        <img src="${book.image}" alt="${book.title}">
        <h3>${book.title}</h3>
        <p>نویسنده: ${book.author}</p>
        <p>ژانر: ${book.category}</p>
        <p>${book.description}</p>
        <strong>${book.price.toLocaleString("fa-IR")} تومان</strong>
        <br><br>
        <button onclick="addToCart(${book.id})">
          افزودن به سبد خرید
        </button>
      </div>
    ;
  });
}
function addToCart(id) {
  const item = cart.find(book => book.id === id);

  if (item) {
    item.quantity++;
  } else {
    const book = books.find(book => book.id === id);
    cart.push({ ...book, quantity: 1 });
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(book => book.id !== id);
  renderCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(book => book.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    renderCart();
  }
}

function renderCart() {
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(book => {
    total += book.price * book.quantity;
    count += book.quantity;

    cartItems.innerHTML += 
      <div class="cart-item">
        <span>${book.title}</span>
        <span>
          <button onclick="changeQuantity(${book.id}, -1)">-</button>
          ${book.quantity}
          <button onclick="changeQuantity(${book.id}, 1)">+</button>
        </span>
        <span>${(book.price * book.quantity).toLocaleString("fa-IR")} تومان</span>
        <button onclick="removeFromCart(${book.id})">حذف</button>
      </div>
    ;
  });

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>سبد خرید شما خالی است.</p>";
  }

  cartCount.textContent = count.toLocaleString("fa-IR");
  totalPrice.textContent = total.toLocaleString("fa-IR");
}

document.getElementById("search-input").addEventListener("input", renderBooks);

document.getElementById("category-filter").addEventListener("change", renderBooks);

document.getElementById("order-button").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("سبد خرید شما خالی است!");
    return;
  }

  alert("سفارش شما ثبت شد!");
  cart = [];
  renderCart();
});

renderBooks();
renderCart();

