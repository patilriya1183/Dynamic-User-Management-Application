import { useState } from "react";
import { useNavigate } from "react-router-dom";

const UserForm = ({ addUser }) => {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !role.trim()) {
      alert("Please fill in both fields!");
      return;
    }
    addUser({ name, role });
    setName("");
    setRole("");
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Add New User</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <button type="submit">Add User</button>
      </form>
    </div>
  );
};

export default UserForm;