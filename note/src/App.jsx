import { useState } from "react";
import "./App.css"
function App() {

  const [note, setNote] = useState("");

  const [notes, setNotes] = useState([]);

  // Add Note
  const addNote = () => {

    setNotes([...notes, note]);

    setNote("");

  };

  // Delete Note
  const deleteNote = (index) => {

    const newNotes = notes.filter(
      (item, i) => i !== index
    );

    setNotes(newNotes);

  };

  return (
    <div>

      <h1>Notes App</h1>

      <input className="inp"
        type="text"
        placeholder="Enter Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={addNote} className="btn">
        Add Note
      </button>

      <hr />

      
      {
        notes.map((item, index) => (

          <div key={index}>

            {/* Heading */}
            <h3>{item}</h3>

            {/* Delete Button */}
            <button
              onClick={() => deleteNote(index)}
            >
              Delete
            </button>

          </div>

        ))
      }

    </div>
  );
}

export default App;