import React, { useState } from "react";
import { Star } from "lucide-react";
import '../style/bookshelves.css';
import Header from "./Header";

interface Book {
  title: string;
  author: string;
  cover?: string;
  dateRead?: string;
  rating?: number;
  releaseDate?: string;
}

const wantToReadBooks: Book[] = [
  { title: "Book A", author: "Author 1", releaseDate: "2025-09-01" },
  { title: "Book B", author: "Author 2", releaseDate: "2025-09-01" },
];

const readBooks: Book[] = [
  { title: "Book C", cover: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1510447136i/13541056.jpg", author: "Author 3", releaseDate: "2025-09-01", dateRead: "2025-09-01", rating: 4 },
  { title: "Book D", author: "Author 4", releaseDate: "2025-09-01", dateRead: "2025-08-15", rating: 5 },
];

export default function Bookshelves() {
  const [selectedShelf, setSelectedShelf] = useState<"Want to Read" | "Read">("Want to Read");

  const booksToShow = selectedShelf === "Want to Read" ? wantToReadBooks : readBooks;

  return (
    <div className="app-container">
        <Header />
        <div className="app-body">
            <div className="bookshelves-container">
            {/* Sidebar */}
            <aside className="sidebar">
                <h2 className="sidebar-title">Bookshelves</h2>
                <ul>
                <li
                    className={selectedShelf === "Want to Read" ? "active" : ""}
                    onClick={() => setSelectedShelf("Want to Read")}
                >
                    Want to Read
                </li>
                <li
                    className={selectedShelf === "Read" ? "active" : ""}
                    onClick={() => setSelectedShelf("Read")}
                >
                    Read
                </li>
                </ul>
            </aside>

            {/* Content Area */}
            <main className="bookshelf-content">
                <h2>{selectedShelf}</h2>
                <table className="bookshelves-table">
                <thead>
                    <tr>
                    <th>Cover</th>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Release Date</th>
                    {selectedShelf === "Read" && <th>Date Read</th>}
                    {selectedShelf === "Read" && <th>Rating</th>}
                    </tr>
                </thead>
                <tbody>
                    {booksToShow.map((book, idx) => (
                    <tr key={idx}>
                        <td className="table-cover">
                        {book.cover ? <img src={book.cover} alt={book.title} /> : "Cover"}
                        </td>
                        <td>{book.title}</td>
                        <td>{book.author}</td>
                        <td>{book.releaseDate}</td>
                        {selectedShelf === "Read" && <td>{book.dateRead}</td>}
                        {selectedShelf === "Read" && (
                        <td className="book-rating">
                            {Array.from({ length: book.rating }).map((_, i) => (
                            <Star key={i} size={16} color="#E91E63" />
                            ))}
                        </td>
                        )}
                    </tr>
                    ))}
                </tbody>
                </table>
            </main>
            </div>
        </div>
    </div>
  );
}
