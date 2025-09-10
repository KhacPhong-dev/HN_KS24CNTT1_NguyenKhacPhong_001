import React from "react";
import { Check, Circle, Trash2 } from "lucide-react";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<Props> = ({ todo, onToggle, onDelete }) => {
  return (
    <li className="group flex items-center gap-3 rounded-2xl border p-3 shadow-sm bg-white">
      <p
        className={`flex-1 text-base ${
          todo.completed ? "line-through text-gray-400" : "text-gray-900"
        }`}
      >
        {todo.text}
      </p>
      <button
        onClick={() => onToggle(todo.id)}
        className={`relative inline-flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
          todo.completed
            ? "bg-black border-black text-white"
            : "bg-white text-gray-500"
        }`}
      >
        {todo.completed ? <Check size={16} /> : <Circle size={16} />}
      </button>
      <button
        onClick={() => onDelete(todo.id)}
        className="p-2 rounded-xl hover:bg-red-50 text-red-600"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
};

export default TodoItem;
