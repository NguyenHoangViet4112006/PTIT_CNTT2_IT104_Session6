class Book {
    constructor(
        public id: number,public title: string,public author: string,public stock: number,public status: string) {}
}
class Member {
    public lendedBooks: LendedBook[] = [];
    constructor(
        public id: number,
        public name: string,
        public contact: string,
        public status: string;
    ) {}
}
class LendedBook {
    constructor(
        public memberId: number,
        public bookId: number,
        public dueDate: string
    ) {}
}
class Library {
    books: Book[] = [];
    members: Member[] = [];

    addBook(book: Book): void {
        this.books.push(book);
        console.log(`Đã thêm sách: ${book.title}`);
    }
    showBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book) => {
            console.log(`ID: ${book.id}, Tiêu đề: ${book.title}, Tác giả: ${book.author}, Số lượng: ${book.stock}, Tình trạng: ${book.status}`);
        });
    }
}
const myLibrary = new Library();
const book1 = new Book(1, "Lập trình JS", "Nguyễn Văn A", 5, "available");
const book2 = new Book(2, "TypeScript cơ bản", "Trần Thị B", 3, "available");
const book3 = new Book(3, "React nâng cao", "Lê Văn C", 2, "available");
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.showBooks();