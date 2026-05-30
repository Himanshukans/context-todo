import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";

function TodoItems({ todo }) {
  const [isTextEditable, setIsTextEditable] = useState(false);
  const [textMsg, setTextMsg] = useState(todo.todo);
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const editText = () => {
    updateTodo(todo.id, { ...todo, todo: textMsg });
    setIsTextEditable(false);
  };

  const toggleDone = () => {
    toggleComplete(todo.id);
  };

  return (
    <div
      className={`flex border border-black/10 rounded-xl px-4 py-2.5 gap-x-3 shadow-md duration-300 items-center text-black font-medium group transition-all ${
        todo.completed
          ? "bg-[#d0f0c0] shadow-inner opacity-75 backdrop-blur-sm"
          : "bg-[#e2d5ed] hover:shadow-lg hover:scale-[1.01]"
      }`}
    >
      <input
        type="checkbox"
        className="cursor-pointer h-4 w-4 accent-green-600 rounded duration-150 transform active:scale-90"
        checked={todo.completed}
        onChange={toggleDone}
      />
      <input
        type="text"
        className={`outline-none w-full bg-transparent rounded-lg text-sm transition-all duration-200 ${isTextEditable ? "border border-black/20 px-2.5 py-0.5 bg-white/50 focus:bg-white/70 shadow-inner" : "border-transparent"} ${todo.completed ? "line-through text-gray-500 italic" : "text-gray-800"}`}
        value={textMsg}
        onChange={(e) => setTextMsg(e.target.value)}
        readOnly={!isTextEditable}
      />
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-white/80 hover:bg-white active:scale-90 shadow-sm disabled:opacity-40 transition-all duration-150 shrink-0"
        onClick={() => {
          if (todo.completed) return;
          if (isTextEditable) {
            editText();
          } else setIsTextEditable((prev) => !prev);
        }}
        disabled={todo.completed}
      >
        {isTextEditable ? "📁" : "✏️"}
      </button>
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-white/80 hover:bg-red-100 hover:text-red-600 active:scale-90 shadow-sm transition-all duration-150 shrink-0"
        onClick={() => deleteTodo(todo.id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItems;
