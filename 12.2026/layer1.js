function createBook(title, author, year) {
    let bookInfo = {
        title: title,
        author: author,
        year: year,
        available: true,
        history: []
    }
    
    return bookInfo;
}

function borrowBook(book, readerName) {
    if (book.available === true) {
        book.available = false;
        book.readerName = readerName;
        book.history.push(readerName);
        return "book is yours"
    } else {
        return "book is not available";
    }
}

function returnBook(book) {
    if (book.available === false) {
        book.available = true;
        book.readerName = null;
        return "Book successfully returned";
    } else {
        return "This book has not been borrowed";
    }
}

function describeBook(book) {
    return "Title: " + book.title + ", Author: " + book.author + ", Year: " + book.year + ", Available: " + book.available;
}

function findByAuthor(books, author) {
    return books.filter(function(book) {
        return book.author === author;
    }) 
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

borrowBook(books[0], "Alex");
console.log(books[0].history);