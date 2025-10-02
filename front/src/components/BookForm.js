import React, { useState } from "react";
import api from "../api";

function BookForm({ onAdd }) {
  const [form, setForm] = useState({ title: "", author: "", isbn: "", quantity: 0 });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    api.post("/books", form).then(() => {
      onAdd();
      setForm({ title: "", author: "", isbn: "", quantity: 0 });
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>➕ Adicionar Livro</h2>
      <input name="title" placeholder="Título" value={form.title} onChange={handleChange} required />
      <input name="author" placeholder="Autor" value={form.author} onChange={handleChange} required />
      <input name="isbn" placeholder="ISBN" value={form.isbn} onChange={handleChange} required />
      <input name="quantity" type="number" placeholder="Quantidade" value={form.quantity} onChange={handleChange} required />
      <button type="submit">Salvar</button>
    </form>
  );
}

export default BookForm;
