class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year =  year;
        this.available = true;
        this.history = [];
        this.readerName = null;
    }
    borrowBook(readerName) {
        if (this.available === true) {
            this.available = false;
            this.readerName = readerName;
            this.history.push(readerName);
            return "book is yours"
        } else {
            return "book is not available";
        }
    }
    returnBook() {
        if (this.available === false) {
            this.available = true;
            this.readerName = null;
            return "Book successfully returned";
        } else {
            return "This book has not been borrowed";
        }
    }
    describeBook() {
        return "Title: " + this.title + ", Author: " + this.author + ", Year: " + this.year + ", Available: " + this.available;
    }
}

function findByAuthor(books, author) {
    return books.filter(function(book) {
        return book.author === author;
    })
}

//let book3 = new Book("1984", "Orwell", 1949);
//let book4 = new Book("The Shining", "King", 1977);
let book5 = new Book("Dracula", "Stoker", 1897);
//let books = [book1, book2, book3, book4, book5];

// Эксперимент 1
let book1 = new Book("The Hobbit", "Tolkien", 1937);
let book2 = new Book("The Lord of the Rings", "Tolkien", 1954);

book1.borrowBook("Bob");

console.log(book1.available);
console.log(book2.available);
// Мой прогноз: false true

// Эксперимент 2
let book3 = book1;
book3.returnBook();

console.log(book1.available);
// Мой прогноз: да книга доступна

// Эксперимент 3
let book4 = new Book("The Hobbit", "Tolkien", 1937);

console.log(book4 === book1);
// Мой прогноз: true, потому что данные одинаковые.
// результат: false.

// Эксперимент 4
console.log(Book.title);
Book.borrowBook("Bob");

// Мой прогноз: undefined undefined