import { useEffect, useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import TodoModal from "./TodoModal";
import Search from "./Search";
import "./TodoApp.css";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/todos")
      .then((res) => res.json())
      .then(setTodos);
  }, []);

  const addTodo = async (text) => {
    const res = await fetch("http://localhost:5000/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const newTodo = await res.json();
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = async (id) => {
    await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "DELETE",
    });
    setTodos(todos.filter((t) => t.id !== id));
  };

  const updateTodo = async (todo) => {
    await fetch(`http://localhost:5000/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    });

    setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
    setEditingTodo(null);
  };

  const filteredTodos = todos.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="container">
        <h1 className="heading">ToDoList</h1>

        <Search value={search} onChange={setSearch} />
        <TodoForm onAdd={addTodo} />
        <TodoList
          todos={filteredTodos}
          onDelete={deleteTodo}
          onEdit={setEditingTodo}
        />

        {editingTodo && (
          <TodoModal
            todo={editingTodo}
            onSave={updateTodo}
            onClose={() => setEditingTodo(null)}
          />
        )}
      </div>
    </>
  );
}
