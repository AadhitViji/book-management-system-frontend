import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleAdd = async () => {
    try {
      await api.post("/books", { title, author, description });
      navigate("/");
    } catch (err) {
      alert("Add failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 600 }}>
      <h3 className="mb-3">Add a New Book</h3>
      <input
        className="form-control mb-2"
        placeholder="Book Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="form-control mb-2"
        placeholder="Author Name"
        onChange={(e) => setAuthor(e.target.value)}
      />
      <textarea
        className="form-control mb-3"
        placeholder="Book Description"
        rows="4"
        onChange={(e) => setDescription(e.target.value)}
      />
      <button className="btn btn-success w-100" onClick={handleAdd}>
        ➕ Add Book
      </button>
    </div>
  );
}
