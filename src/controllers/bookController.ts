import { Request, Response } from 'express';
import { readBooks, writeBooks } from '../services/fileDb';
import { Book } from '../models/Book';

export const renderHome = (req: Request, res: Response) => {
    res.render('home'); 
};

export const listBooks = (req: Request, res: Response) => {
    const books = readBooks();
    res.render('books', { books }); 
};

export const searchBooks = (req: Request, res: Response) => {
    const searchQuery = (req.query.name as string) || '';
    const books = readBooks();
    const filteredBooks = books.filter(b => 
        b.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    res.render('search', { books: filteredBooks, searchQuery }); 
};

export const addBook = (req: Request, res: Response) => {
    const { title, author } = req.body;
    const books = readBooks();
    
    const newBook: Book = {
        id: Date.now().toString(),
        title,
        author
    };
    
    books.push(newBook);
    writeBooks(books);
    
    res.redirect('/books'); 
};