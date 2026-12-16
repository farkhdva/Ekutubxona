
const books = [
    {
        title: "O'tkan kunlar",
        author: "Abdulla Qodiriy",
        category: "roman",
        icon: "📕"
    },
    {
        title: "Mehrobdan chayon",
        author: "Abdulla Qodiriy",
        category: "roman",
        icon: "📘"
    },
    {
        title: "Temur tuzuklari",
        author: "Amir Temur",
        category: "tarix",
        icon: "📙"
    },
    {
        title: "Boburnoma",
        author: "Zahiriddin Muhammad Bobur",
        category: "tarix",
        icon: "📗"
    },
    {
        title: "Fizika asoslari",
        author: "Ilmiy adabiyot",
        category: "ilm",
        icon: "📚"
    },
    {
        title: "Matematika",
        author: "O'quv qo'llanma",
        category: "ilm",
        icon: "📖"
    }
];

const container = document.getElementById("bookContainer");

function displayBooks(data) {
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p>Kitob topilmadi!</p>";
        return;
    }

    data.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        const cover = document.createElement("div");
        cover.className = "book-cover";
        cover.textContent = book.icon;

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Muallif: " + book.author;

        const category = document.createElement("p");
        category.textContent = "Kategoriya: " + book.category;

        const button = document.createElement("button");
        button.textContent = "Batafsil";

        button.addEventListener("click", () => {
            alert(
                "Kitob: " + book.title +
                "\nMuallif: " + book.author +
                "\nKategoriya: " + book.category
            );
        });

        card.append(cover, title, author, category, button);
        container.appendChild(card);
    });
}

function filterBooks(category, button) {
    document.querySelectorAll(".categories button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    const filtered = category === "all"
        ? books
        : books.filter(book => book.category === category);

    displayBooks(filtered);
}

document.getElementById("searchInput")
    .addEventListener("input", function() {
        const value = this.value.toLowerCase();

        const filtered = books.filter(book =>
            book.title.toLowerCase().includes(value) ||
            book.author.toLowerCase().includes(value)
        );

        document.querySelectorAll(".categories button")
            .forEach(btn => btn.classList.remove("active"));

        displayBooks(filtered);
    });

displayBooks(books);
