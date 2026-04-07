class Book {
    private static nextId: number = 0;
    
    public readonly id: number;
    public readonly title: string;
    public readonly author: string;
    public readonly createdAt: number;

    constructor(title: string, author: string) {
        Book.nextId++;
        this.id = Book.nextId;
        this.title = title;
        this.author = author;
        this.createdAt = Date.now();
    }

    getInfo(): string {
        return `ID: ${this.id} | Название: ${this.title} | Автор: ${this.author}`;
    }
}

// Хранилище книг
class BookStore {
    private books: Book[] = [];

    public add(book: Book): void {
        this.books.push(book);
    }

    public list(): readonly Book[] {
        return this.books;
    }

    public size(): number {
        return this.books.length;
    }

    // Проверка на дубликаты
    public exists(title: string, author: string): boolean {
        for (const book of this.books) {
            if (book.title === title && book.author === author) {
                return true;
            }
        }
        return false;
    }
}

// Приложение
class App {
    private titleInput: HTMLInputElement;
    private authorInput: HTMLInputElement;
    private addBtn: HTMLButtonElement;
    private counter: HTMLSpanElement;
    private cardsContainer: HTMLDivElement;
    private errorEl: HTMLDivElement;

    constructor(private store: BookStore) {
        this.titleInput = this.must<HTMLInputElement>("#bookTitle");
        this.authorInput = this.must<HTMLInputElement>("#bookAuthor");
        this.addBtn = this.must<HTMLButtonElement>("#addBtn");
        this.counter = this.must<HTMLSpanElement>("#counter");
        this.cardsContainer = this.must<HTMLDivElement>("#cards");
        this.errorEl = this.must<HTMLDivElement>("#error");

        this.addBtn.addEventListener("click", () => this.onAdd());
    }

    private onAdd(): void {
        const title = this.normalize(this.titleInput.value);
        const author = this.normalize(this.authorInput.value);

        // проверка на пустые поля
        if (!title || !author) {
            this.showError("Заполните все поля");
            return;
        }

        // проверка на дубликат
        if (this.store.exists(title, author)) {
            this.showError("Такая книга уже есть");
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

    private showError(msg: string): void {
        this.errorEl.textContent = msg;
    }

    private normalize(str: string): string {
        return str.trim().replace(/\s+/g, " ");
    }

    private must<T extends Element>(selector: string): T {
        const el = document.querySelector(selector);
        if (!el) throw new Error(`Элемент ${selector} не найден`);
        return el as T;
    }

    private render(): void {
        this.counter.textContent = String(this.store.size());
        this.cardsContainer.innerHTML = "";

        for (const book of this.store.list()) {
            const card = document.createElement("div");
            card.className = "card";

            const titleEl = document.createElement("div");
            titleEl.textContent = `Книга: ${book.title}`;

            const authorEl = document.createElement("div");
            authorEl.textContent = `... ${book.author}`;

            const idEl = document.createElement("div");
            idEl.textContent = `ID: ${book.id}`;

            card.append(titleEl, authorEl, idEl);
            this.cardsContainer.append(card);
        }
    }
}

new App(new BookStore());