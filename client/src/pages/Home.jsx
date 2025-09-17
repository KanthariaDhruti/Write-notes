import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Home() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/notes")
      .then((res) => setNotes(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="pl-10 h-135.5 bg-red-50">
      <p className="text-3xl">Add Your notes here</p>
      <h1 className="pt-3 text-lg">All Notes</h1>
      <ul>
        {notes.map((note) => (
          <li
            className="p-6 rounded-lg bg-cyan-500 text-white font-bold text-lg mt-4 w-80"
            key={note._id}
          >
            <Link to={`/note/${note._id}`}>{note.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
