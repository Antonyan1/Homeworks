function createBook(title, author, year) {
    let booksInfo = {
        title: title,
        author: author,
        year: year,
        available: true
    }
    
    return booksInfo;
}

function borrowBook(book, readerName) {
    if (book.available === true) {
        book.available = false;
        book.readerName = readerName;
    } else {
        return "book is not available";
    }
}

function returnBook(book) {
    if (book.available === false) {
        book.available = true;
        book.readerName = null;
    } else {
        return "This book has not been borrowed";
    }
}

function describeBook(book) {
    return "Title: " + book.title + ", Author: " + book.author + ", Year: " + book.year + ", Available: " + book.available;
}

function findByAuthor(books, author) {
    let bookWithSameAuthor = []
    for (let booksI = 0; booksI < books.length; booksI++) {
        if (books[booksI].author === author) {
            bookWithSameAuthor.push(books[booksI]);
        }
    }
    return bookWithSameAuthor;
}

let books = [
    createBook("The Hobbit", "Tolkien", 1937),
    createBook("The Lord of the Rings", "Tolkien", 1954),
    createBook("1984", "Orwell", 1949),
    createBook("The Shining", "King", 1977),
    createBook("Dracula", "Stoker", 1897)
];

console.log(books);

borrowBook(books[0], "David");
console.log(books[0]);

console.log(borrowBook(books[0], "Alex"));

returnBook(books[0]);
console.log(books[0]);

console.log(returnBook(books[0]));

console.log(describeBook(books[1]));

console.log(findByAuthor(books, "Tolkien"));
console.log(findByAuthor(books, "Unknown"));