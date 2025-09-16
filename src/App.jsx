import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // track which task is being edited
  const [editText, setEditText] = useState(""); // track current edit text

// editIndex = 1
// editText = "Hii"



  // Add task
  const addTask = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  // Delete task
  const deleteTask = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  // Start editing
  const startEdit = (index) => {
    setEditIndex(index);
    setEditText(todos[index]);
  };

  // Save edit
  const saveEdit = (index) => {
    const updatedTodos = todos.map((t, i) =>
      i === index ? editText : t
    );
    setTodos(updatedTodos);
    setEditIndex(null);
    setEditText("");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h1>📝 To-Do List</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
          style={{ padding: "8px", width: "70%" }}
        />
        <button onClick={addTask} style={{ padding: "8px 12px", marginLeft: "5px" }}>
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {editIndex === index ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)  }
                  style={{ padding: "5px", width: "60%" }}
                />
                <button
                  onClick={() => saveEdit(index)}
                  style={{ marginLeft: "5px", padding: "4px 8px" }}
                >
                  ✅ Save
                </button>
              </>
            ) : (
              <>
                <span>{todo}</span>
                <button
                  onClick={() => startEdit(index)}
                  style={{ marginLeft: "10px", padding: "4px 8px" }}
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => deleteTask(index)}
                  style={{ marginLeft: "5px", padding: "4px 8px" }}
                >
                  ❌ Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
