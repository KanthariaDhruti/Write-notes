import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddNote() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:5000/api/notes", { title, content })
      .then(() => navigate("/"));
  };

  return (
    <div className="p-10 h-135 bg-red-50">
      <h1 className="mb-5 text-2xl text-indigo-800">Add Note</h1>
      <form className="flex flex-col" onSubmit={handleSubmit}>
        <input
          className="border border-slate-200 w-50 my-4 outline-none rounded-md p-2 bg-white"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="border border-slate-200 w-70 resize-none my-4 outline-none h-auto rounded-md p-2 bg-white"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          type="submit"
          className="cursor-pointer bg-yellow-400 text-white w-20 p-2 rounded-lg mt-2"
        >
          Add
        </button>
      </form>
    </div>
  );
}

export default AddNote;
