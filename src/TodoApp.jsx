import React, { useState } from "react";
import "./App.css";

const TodoApp = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [color, setColor] = useState("#000000");

  const handleAddTask = () => {
    if (task.trim() === "") {
      alert("⚠️ Please enter a task!");
    } else {
      setTodos([...todos, { text: task, completed: false, color }]);
      setTask("");
      setColor("#000000");
    }
  };

  const handleViewTask = (todo) => {
    alert(todo.text);
  }

  const handleToggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const handleDeleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleEditTask = (index) => {
    const newText = prompt("✏️ Edit your task:", todos[index].text);
    if (newText) {
      const newTodos = [...todos];
      newTodos[index].text = newText;
      setTodos(newTodos);
    }
  };

  return (
    <div className="todo-container">
      <h1>My To-Do List</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Add a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
        />

        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="color-picker"
        />

        <button onClick={handleAddTask}>Add</button>
      </div>

      {todos.length === 0 ? (
        <p className="empty-text">Your to-do list is empty. Add a task!</p>
      ) : (
        <ul className="task-list">
          {todos.map((todo, index) => (
            <li
              key={index}
              style={{ color: todo.color }}
              className={todo.completed ? "completed" : ""}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleComplete(index)}
              />
              <span className="task-text">{todo.text}</span>
              <div className="task-actions"></div>
              <button className="view-btn" onClick={() => handleViewTask(todo)}>👁 View</button>
              <button className="edit-btn" onClick={() => handleEditTask(index)}>✏️Edit</button>
              <button className="delete-btn" onClick={() => handleDeleteTask(index)}>❌Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoApp;
