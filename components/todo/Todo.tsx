"use client";

import { useEffect, useState } from "react";
import { useToast } from "@/components/ui/toaster";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

function Todo() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addToast } = useToast();

  // Fetch all todos on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    try {
      setLoading(true);
      const res = await fetch("/api/todos");
      if (!res.ok) throw new Error("Failed to fetch todos");
      const data: Todo[] = await res.json();
      setTodos(data);
    } catch (err) {
      setError("Could not load todos. Is the database running?");
      addToast("Could not load todos. Is the database running?", "error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    const title = input.trim();
    if (!title) return;

    try {
      setAdding(true);
      setError(null);
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error("Failed to add todo");
      const newTodo: Todo = await res.json();
      setTodos((prev) => [newTodo, ...prev]);
      setInput("");
      addToast(`Added: "${newTodo.title}"`, "success");
    } catch (err) {
      setError("Failed to add todo.");
      addToast("Failed to create todo item.", "error");
      console.error(err);
    } finally {
      setAdding(false);
    }
  }


  async function handleDelete(id: string) {
    // Optimistic update
    const todoToDelete = todos.find((t) => t.id === id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
    try {
      const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      addToast(todoToDelete ? `Deleted "${todoToDelete.title}"` : "Todo deleted.", "success");
    } catch (err) {
      addToast("Failed to delete todo.", "error");
      setError("Failed to delete todo.");
      await fetchTodos(); // Refetch to restore state
      console.error(err);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleAdd();
  }

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="max-w-lg mx-auto mt-8 p-6 bg-white rounded-2xl shadow-lg">
      {/* Add Todo Input */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          disabled={adding}
        />
        <button
          onClick={handleAdd}
          disabled={adding || input.trim() === ""}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
        >
          {adding ? "Adding…" : "Add"}
        </button>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="mb-4 px-4 py-2 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="ml-2 font-bold">×</button>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <p className="text-center text-gray-400 text-sm py-8">Loading todos…</p>
      ) : todos.length === 0 ? (
        <p className="text-center text-gray-400 text-sm py-8">No todos yet. Add one above!</p>
      ) : (
        <>
          {/* Stats */}
          <p className="text-xs text-gray-400 mb-3">
            {completedCount} of {todos.length} completed
          </p>

          {/* Todo List */}
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-3 px-4 py-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors group"
              >
                {/* Title */}
                <span
                  className={`flex-1 text-sm ${
                    todo.completed ? "line-through text-gray-400" : "text-gray-700"
                  }`}
                >
                  {todo.title}
                </span>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all text-lg leading-none"
                  aria-label="Delete todo"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default Todo;