import { useState } from "react";
import "./AdminPages.css";

export default function News() {
  const [news, setNews] = useState([
    { id: 1, title: "First Graduating Class of FCI Arish", date: "2025-08-07" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
  });

  const handleAdd = () => {
    setEditing(null);
    setFormData({ title: "", date: "" });
    setShowForm(true);
  };

  const handleEdit = (n) => {
    setEditing(n);
    setFormData(n);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setNews(news.filter((n) => n.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editing) {
      setNews(
        news.map((n) =>
          n.id === editing.id ? { ...formData, id: n.id } : n
        )
      );
    } else {
      setNews([...news, { ...formData, id: Date.now() }]);
    }

    setShowForm(false);
  };

  return (
    <div className="admin-page">
      <h1>Manage News</h1>

      <button className="btn-add" onClick={handleAdd}>
        Add News
      </button>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {news.map((n) => (
            <tr key={n.id}>
              <td>{n.title}</td>
              <td>{n.date}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(n)}>
                  Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(n.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <div className="modal">
          <form className="modal-content" onSubmit={handleSubmit}>
            <h3>{editing ? "Edit News" : "Add News"}</h3>

            <input
              placeholder="News Title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />

            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              required
            />

            <div className="modal-actions">
              <button className="btn-add">Save</button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
