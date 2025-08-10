import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch {
      alert("Login required");
      navigate("/login");
    }
  };

  const deleteBook = async (id) => {
    await api.delete(`/books/${id}`);
    fetchBooks();
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="container mt-5">
      <h3>Your Books</h3>
      <button className="btn btn-success mb-3" onClick={() => navigate("/add")}>➕ Add Book</button>
      {books.length === 0 && <p>No books found.</p>}
      {books.map((book) => (
        <div key={book._id} className="card mb-3">
          <div className="card-body">
            <h5 className="card-title">{book.title}</h5>
            <h6 className="card-subtitle mb-2 text-muted">{book.author}</h6>
            <p className="card-text">{book.description}</p>
            <button className="btn btn-danger" onClick={() => deleteBook(book._id)}>🗑 Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
