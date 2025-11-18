'use client';
import { useState, useEffect } from 'react';
import TodoForm from '@/components/TodoForm';
import TodoList from '@/components/TodoList';
import FilterButtons from '@/components/FilterButtons';
import { API_URL } from "@/lib/api";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  // -------- Fetch todos from Rails backend ----------
  useEffect(() => {
    fetch(`${API_URL}/todos`)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Failed to load todos:", err));
  }, []);

  // ------------ Create Todo (POST) -------------------
  const addTodo = async (text) => {
    const res = await fetch(`${API_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const newTodo = await res.json();
    setTodos([newTodo, ...todos]);
  };

  // ------------ Toggle Todo (PATCH) ------------------
  const toggleTodo = async (id) => {
    const todo = todos.find(t => t.id === id);

    const res = await fetch(`${API_URL}/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        todo: { completed: !todo.completed }
      }),
    });

    const updated = await res.json();
    setTodos(todos.map(t => (t.id === id ? updated : t)));
  };

  // ------------ Delete Todo (DELETE) -----------------
  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/todos/${id}`, { method: "DELETE" });
    setTodos(todos.filter(t => t.id !== id));
  };

  // ------------ Filtering UI -------------------------
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">
            Todo List
          </h1>

          <p className="text-gray-500 mb-8 text-center">
            {activeCount} {activeCount === 1 ? 'task' : 'tasks'} remaining
          </p>

          <TodoForm onAdd={addTodo} />
          <FilterButtons filter={filter} onFilterChange={setFilter} />
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </div>
      </div>
    </div>
  );
}
