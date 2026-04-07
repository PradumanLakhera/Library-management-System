let library = JSON.parse(localStorage.getItem("library")) || [];

// Add Book
function addBook() {
    const titleInput = document.getElementById("title");
    const authorInput = document.getElementById("author");

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (!title || !author) {
        alert("Please fill all fields!");
        return;
    }

    const book = {
        title,
        author,
        issued: false
    };

    library.push(book);
    saveData();
    displayBooks();

    titleInput.value = "";
    authorInput.value = "";
}

// Display Books
function displayBooks() {
    const list = document.getElementById("bookList");
    list.innerHTML = "";

    if (library.length === 0) {
        list.innerHTML = "<p>No books available</p>";
        return;
    }

    library.forEach((book, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div class="book-info">
                <strong>${book.title}</strong><br>
                ${book.author}<br>
                <span class="status">${book.issued ? "Issued" : "Available"}</span>
            </div>

            <div class="card-buttons">
                <button class="issue-btn" onclick="toggleIssue(${index})">
                    ${book.issued ? "Return" : "Issue"}
                </button>
                <button class="delete-btn" onclick="deleteBook(${index})">
                    Delete
                </button>
            </div>
        `;

        list.appendChild(li);
    });
}

// Toggle Issue / Return
function toggleIssue(index) {
    library[index].issued = !library[index].issued;
    saveData();
    displayBooks();
}

// Delete Book
function deleteBook(index) {
    if (confirm("Delete this book?")) {
        library.splice(index, 1);
        saveData();
        displayBooks();
    }
}

// Save to localStorage
function saveData() {
    localStorage.setItem("library", JSON.stringify(library));
}

// Search Books
function searchBooks() {
    const query = document.getElementById("search").value.toLowerCase();

    const filtered = library.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
    );

    displayFilteredBooks(filtered);
}

// Display Filtered Books
function displayFilteredBooks(filteredBooks) {
    const list = document.getElementById("bookList");
    list.innerHTML = "";

    filteredBooks.forEach((book, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div class="book-info">
                <strong>${book.title}</strong><br>
                ${book.author}<br>
                <span class="status">${book.issued ? "Issued" : "Available"}</span>
            </div>
        `;

        list.appendChild(li);
    });
}

// Load books on start
displayBooks();