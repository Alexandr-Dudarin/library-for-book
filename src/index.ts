interface IBook {
    title: string;
    author: string;
    year: number;
    checkout(): void;
}

abstract class Book implements IBook {
    protected bookTitle: string;
    protected bookAuthor: string;
    protected bookYear: number;

    constructor(title: string, author: string, year: number) {
        this.bookTitle = title;
        this.bookAuthor = author;
        this.bookYear = year;
    }

    get title() {
        return this.bookTitle
    }

    get author() {
        return this.bookAuthor
    }

    get year() {
        return this.bookYear
    }

    abstract checkout(): void
}

class LibraryBook extends Book implements IBook {
    checkout(): void {
        console.log("Книга выдана");
    }
}

class DigitalBook extends Book implements IBook {
    checkout(): void {
        console.log("Книга загружена на устройство");
    }
}

class Library {
    private books: IBook[] = []

    addBook(book: IBook): void {
        this.books.push(book);
    }

    checkoutBook(title: string): void {
        const book = this.books.find(b => b.title === title);

        if (book) {
            book.checkout();
        } else {
            console.log("Книга не найдена");
        }
    }
}

const libraryInstance = new Library();

const libraryBook = new LibraryBook("Скотный двор", "Джордж Оруэлл", 1945);
const digitalBook = new DigitalBook("Приключения Шерлока Холмса", "Артур Конан Дойл", 1892);

libraryInstance.addBook(libraryBook);
libraryInstance.addBook(digitalBook);

libraryInstance.checkoutBook("Скотный двор");
libraryInstance.checkoutBook("Приключения Шерлока Холмса");
libraryInstance.checkoutBook("Психология");