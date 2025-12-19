import { useState } from "react";
import "./AdminPages.css";

export default function Students() {
  const [students, setStudents] = useState([
    { id: 1, name: "Ahmed Ali", email: "ahmed@example.com", department: "CS" },
    { id: 2, name: "Mona Sami", email: "mona@example.com", department: "Math" },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
  });

  // Add
  const handleAdd = () => {
    setEditing(null);
    setFormData({ name: "", email: "", department: "" });
    setShowForm(true);
  };

  // Edit
  const handleEdit = (student) => {
    setEditing(student);
    setFormData(student);
    setShowForm(true);
  };

  // Save
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editing) {
      setStudents(
        students.map((s) =>
          s.id === editing.id ? { ...formData, id: s.id } : s
        )
      );
    } else {
      setStudents([...students, { ...formData, id: Date.now() }]);
    }

    setShowForm(false);
  };

  // Delete
  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <h1>Manage Students</h1>

      <button className="btn-add" onClick={handleAdd}>
        Add Student
      </button>

      <input
        className="search-input"
        placeholder="Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.department}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(s)}>
                  Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* FORM */}
      {showForm && (
        <div className="modal">
          <form className="modal-content" onSubmit={handleSubmit}>
            <h3>{editing ? "Edit Student" : "Add Student"}</h3>

            <input
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />

            <input
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />

            <input
              placeholder="Department"
              value={formData.department}
              onChange={(e) =>
                setFormData({ ...formData, department: e.target.value })
              }
              required
            />

            <div className="modal-actions">
              <button type="submit" className="btn-add">
                Save
              </button>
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
