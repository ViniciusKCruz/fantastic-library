import React, { useEffect, useState } from "react";
import api from "../api";

function BookList({ onDelete, refresh }) {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get("/books").then(res => setBooks(res.data));
  }, [refresh]);

  return (
    <div>
      <h2>📚 Lista de Livros</h2>
      <ul>
        {books.map(book => (
          <li key={book.id}>
            <b>{book.title}</b> - {book.author} (ISBN: {book.isbn})  
            <button onClick={() => onDelete(book.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;
