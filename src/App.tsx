import React, { useState } from "react";
import { Plus } from "lucide-react";
import TodoItem, { Todo } from "./Components/TodoItem";

function createId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (!value.trim()) return;
    const newTodo: Todo = {
      id: createId(),
      text: value.trim(),
      completed: false,
    };
    setTodos([newTodo, ...todos]);
    setValue("");
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-pink-200 flex items-center justify-center">
      <div className="w-full max-w-md bg-pink-400 text-amber-50 rounded-3xl p-6 shadow-lg">
        <h1 className="text-3xl font-bold text-cyan-50 mb-2">Todo List</h1>
        <p className="text-sm text-amber-50 mb-4">
          Get things done, one item at a time.
        </p>

        <div className="flex mb-4">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Add a new task..."
            className="flex-1 border rounded-l-xl px-3 py-2 outline-none"
          />
          <button
            onClick={handleAdd}
            className="inline-flex items-center gap-2 rounded-r-xl px-4 py-2 bg-pink-600 text-white"
          >
            <Plus size={16} /> Add
          </button>
        </div>

        <ul className="space-y-3">
          {todos.length === 0 ? (
            <p className="text-center text-gray-400">No tasks yet. Add one!</p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default App;
