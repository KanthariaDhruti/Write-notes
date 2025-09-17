import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/notes/${id}`)
      .then((res) => setNote(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleDelete = () => {
    axios
      .delete(`http://localhost:5000/api/notes/${id}`)
      .then(() => navigate("/")) // go back to home after delete
      .catch((err) => console.error(err));
  };

  if (!note) return <p>Loading...</p>;

  return (
    <div className="h-136 bg-red-50">
      <div className="bg-cyan-500 w-80 ml-10 pl-10 pt-5 pb-5 rounded-xl">
        <h1 className="text-2xl text-white font-bold">{note.title}</h1>
        <p className="mt-2 text-white">{note.content}</p>
        <button
          onClick={handleDelete}
          className="text-white cursor-pointer p-3 bg-yellow-400 rounded-lg mt-6"
        >
          Delete Note
        </button>
      </div>
    </div>
  );
}

export default ViewNote;
