import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
  // TODO 1
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(dbPath)) {
    const initialData: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), "utf-8");
    return initialData;
  }

  const fileContent = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(fileContent) as DbShape;
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  // TODO 2
  const data = JSON.stringify(db, null, 2);
  fs.writeFileSync(dbPath, data, "utf-8");
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books
  return readDb().books; // TODO 3
}

export function addBook(bookName: string): Book {
  // TODO 4:
  // - read db
  // - find max bookNo
  // - create newBook { bookNo: max+1, bookName }
  // - push, write db
  // - return newBook
  
  const db = readDb(); // TODO 4 Start

  let maxId = 0;
  if (db.books.length > 0) {
    maxId = Math.max(...db.books.map((b) => b.bookNo));
  }

  const newBook: Book = {
    bookNo: maxId + 1,
    bookName: bookName,
  };

  db.books.push(newBook);
  writeDb(db);

  return newBook; // TODO 4 End
}

// Extra for Challenge: Delete Book
export function deleteBook(id: number) {
  const db = readDb();
  db.books = db.books.filter((b) => b.bookNo !== id);
  writeDb(db);
}