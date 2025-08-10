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
      await api.post("/books", { title, author, description});
      navigate("/");
    } catch (err) {
      alert("Add failed");
    }
  };

  return (
    <div>
      <h2>Add Book</h2>
      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Author" onChange={(e) => setAuthor(e.target.value)} />
      <textarea placeholder="Description" onChange={(e) => setDescription(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
