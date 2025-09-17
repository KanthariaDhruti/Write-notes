import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import AddNote from "./pages/AddNote";
import ViewNote from "./pages/ViewNote";
import "./app.css"

function App() {
  return (
    <Router>
      <nav className="p-10 bg-red-50 text-xl font-bold">
        <Link to="/">Home</Link> | <Link to="/add">Add Note</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddNote />} />
        <Route path="/note/:id" element={<ViewNote />} />
      </Routes>
    </Router>
  );
}

export default App;
