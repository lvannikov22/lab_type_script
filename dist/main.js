"use strict";
class Book {
    constructor(title, author) {
        Book.nextId++;
        this.id = Book.nextId;
        this.title = title;
        this.author = author;
        this.createdAt = Date.now();
    }
    getInfo() {
        return `ID: ${this.id} | Название: ${this.title} | Автор: ${this.author}`;
    }
}
Book.nextId = 0;
// Хранилище книг
class BookStore {
    constructor() {
        this.books = [];
    }
    add(book) {
        this.books.push(book);
    }
    list() {
        return this.books;
    }
    size() {
        return this.books.length;
    }
    // Проверка на дубликаты
    exists(title, author) {
        for (const book of this.books) {
            if (book.title === title && book.author === author) {
                return true;
            }
        }
        return false;
    }
}
// приложение
class App {
    constructor(store) {
        this.store = store;
        this.titleInput = this.must("#bookTitle");
        this.authorInput = this.must("#bookAuthor");
        this.addBtn = this.must("#addBtn");
        this.counter = this.must("#counter");
        this.cardsContainer = this.must("#cards");
        this.errorEl = this.must("#error");
        this.addBtn.addEventListener("click", () => this.onAdd());
    }
    onAdd() {
        const title = this.normalize(this.titleInput.value);
        const author = this.normalize(this.authorInput.value);
        // проверка на пустые поля
        if (!title || !author) {
            this.showError("Заполните все поля");
            return;
        }
        // проверка на дубликат
        if (this.store.exists(title, author)) {
            this.showError("Такая книга уже есть в списке");
            return;
        }
        this.showError("");
        const book = new Book(title, author);
        this.store.add(book);
        this.render();
        // Очистка полей
        this.titleInput.value = "";
        this.authorInput.value = "";
    }
    showError(msg) {
        this.errorEl.textContent = msg;
    }
    normalize(str) {
        return str.trim().replace(/\s+/g, " ");
    }
    must(selector) {
        const el = document.querySelector(selector);
        if (!el)
            throw new Error(`Элемент ${selector} не найден`);
        return el;
    }
    render() {
        this.counter.textContent = String(this.store.size());
        this.cardsContainer.innerHTML = "";
        for (const book of this.store.list()) {
            const card = document.createElement("div");
            card.className = "card";
            const titleEl = document.createElement("div");
            titleEl.textContent = `название: ${book.title}`;
            const authorEl = document.createElement("div");
            authorEl.textContent = `Автор: ${book.author}`;
            const idEl = document.createElement("div");
            idEl.textContent = `ID: ${book.id}`;
            card.append(titleEl, authorEl, idEl);
            this.cardsContainer.append(card);
        }
    }
}
new App(new BookStore());
