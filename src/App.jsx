// src/App.jsx

import BookCard from "./BookCard";
import books from "./booksData";
import "./App.css";

export default function App() {
  const totalBooks = books.length;

  // Calculate most common genre manually
  const mostCommonGenre = "Fiction";

  return (
    <div className="container">
      <header>
        <h1>My Book Collection</h1>
        <h3>Books That Changed My Perspective</h3>
      </header>

      <section className="books-list">
        {books.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            genre={book.genre}
            year={book.year}
            description={book.description}
          />
        ))}
      </section>

      <section className="summary">
        <h2>Books Summary</h2>
        <p>Total Books: {totalBooks}</p>
        <p>Most Common Genre: {mostCommonGenre}</p>
      </section>

      <footer>
        <p>Created by: Your Name</p>
        <p>Email: yourname@email.com</p>
        <p>© 2025 Book Lover</p>
      </footer>
    </div>
  );
}
