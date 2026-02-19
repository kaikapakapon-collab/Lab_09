import express from 'express';
import path from 'path';
import { renderHome, listBooks, searchBooks, addBook } from './controllers/bookController';

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); 

app.use(express.urlencoded({ extended: true }));

app.get('/', renderHome);
app.get('/books', listBooks);
app.get('/books/search', searchBooks);
app.post('/books', addBook);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server http://localhost:${PORT}`);
});