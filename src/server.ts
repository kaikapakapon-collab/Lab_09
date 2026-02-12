import express, { Request, Response } from "express";
import path from "path";
import { addBook, readBooks, deleteBook } from "./services/bookFileDb";

const app = express();
const PORT = process.env.PORT || 3000;

// TODO 5: Add middleware for HTML form + JSON + static files
// - app.use(express.urlencoded({ extended: true }));
// - app.use(express.json());
// - app.use(express.static(path.join(process.cwd(), "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", (req: Request, res: Response) => {
  // TODO 6: Send public/index.html
  // Hint: res.sendFile(path.join(process.cwd(), "public", "index.html"));
  res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

app.get("/books", (req: Request, res: Response) => {
  // TODO 7: Return all books as JSON
  // Hint: const books = readBooks(); return res.json(books);
  
  // Extra: Search Logic
  const term = req.query.term as string;
  const allBooks = readBooks();

  if (term) {
    const filtered = allBooks.filter((b) => 
      b.bookName.toLowerCase().includes(term.toLowerCase())
    );
    return res.json(filtered);
  }

  return res.json(allBooks);
});

app.post("/books/add", (req: Request, res: Response) => {
  try {
    // TODO 8: Read bookName from req.body.bookName and validate (trim it)
    // If empty -> return res.status(400).send("bookName is required");
    const bookName = req.body.bookName;
    if (!bookName || bookName.trim() === "") {
      return res.status(400).send("bookName is required");
    }

    // TODO 9: Call addBook(bookName)
    addBook(bookName.trim());

    // TODO 10: Redirect to "/" after success
    // Hint: return res.redirect("/");
    res.redirect("/");
 
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
});

// Extra: Delete Route
app.post("/books/delete/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  deleteBook(id);
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});