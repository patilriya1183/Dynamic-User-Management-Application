import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import NavBar from "./component/navbar";
import Header from "./component/header";
import UserForm from "./component/userForm";
import Card from "./component/card";

const initialUsers = [
  { id: 1, name: "Alice", role: "Admin" },
  { id: 2, name: "Bob", role: "User" },
];

function App() {
  const [users, setUsers] = useState(initialUsers);

  const addUser = (user) => {
    setUsers([...users, { id: users.length + 1, ...user }]);
  };

  return (
    <Router>
      <div className="App">
        <Header />
        <NavBar />
        <Routes>
          <Route
            path="/"
            element={
              <div className="cards-container">
                {users && users.length > 0 ? (
                  users.map((user) => (
                    <Card key={user.id} title={user.name} description={user.role} />
                  ))
                ) : (
                  <p>No users available</p>
                )}
              </div>
            }
          />
          <Route path="/add-user" element={<UserForm addUser={addUser} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;