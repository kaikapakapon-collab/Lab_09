import fs from 'fs';
import path from 'path';
import { Book } from '../models/Book';

const filePath = path.join(__dirname, '../../data/books.json');

export const readBooks = (): Book[] => {
    const rawData = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(rawData);
};

export const writeBooks = (books: Book[]): void => {
    fs.writeFileSync(filePath, JSON.stringify(books, null, 2), 'utf-8');
};