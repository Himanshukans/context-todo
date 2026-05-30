import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";

function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();

  const add = (e) => {
    e.preventDefault();
    if (!todo) return;
    addTodo({ todo, completed: false });
    setTodo("");
  };

  return (
    <form onSubmit={add} className="flex shadow-sm rounded-lg overflow-hidden">
      <input
        type="text"
        placeholder="Write your todo here"
        value={todo}
        className="w-full border border-black/10 rounded-l-lg px-4 py-2 outline-none duration-200 bg-white/15 text-white placeholder-white/50 focus:bg-white/25 focus:border-white/20"
        onChange={(e) => setTodo(e.target.value)}
      />
      <button
        type="submit"
        className="rounded-r-lg px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold shadow-md active:scale-95 transition-all duration-150 shrink-0"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
