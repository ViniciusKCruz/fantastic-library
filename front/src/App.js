import React, { useState } from "react";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import api from "./api";

function App() {
  const [refresh, setRefresh] = useState(false);

  const handleAdd = () => setRefresh(!refresh);
  const handleDelete = id => {
    api.delete(`/books/${id}`).then(() => setRefresh(!refresh));
  };

  return (
    <div>
      <h1>📖 Fantastic Library</h1>
      <BookForm onAdd={handleAdd} />
      <BookList onDelete={handleDelete} refresh={refresh} />
    </div>
  );
}

export default App;
