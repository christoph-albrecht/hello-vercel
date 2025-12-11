'use client'; // This directive is necessary for using React hooks like useState

import { useState, type ChangeEvent, type FormEvent } from 'react';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function Home() {
  // State to hold the list of todos
  const [todos, setTodos] = useState<Todo[]>([]);
  // State to hold the current input value
  const [inputValue, setInputValue] = useState('');

  // Action 1: Add a todo
  const addTodo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inputValue.trim()) return; // Prevent empty todos

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue(''); // Clear input after adding
  };

  // Action 2: Mark a todo as complete
  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-50 text-black">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          My Todo List
        </h1>

        {/* Input Form */}
        <form onSubmit={addTodo} className="flex gap-2 mb-6">
          <input
            type="text"
            className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setInputValue(e.target.value)
            }
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Add
          </button>
        </form>

        {/* Todo List */}
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              onClick={() => toggleTodo(todo.id)}
              className="flex items-center gap-3 p-3 border rounded cursor-pointer hover:bg-gray-50 transition"
            >
              {/* Checkbox visual */}
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center
                  ${todo.completed ? 'bg-green-500 border-green-500' : 'border-gray-400'}`}
              >
                {todo.completed && <span className="text-white text-xs">✓</span>}
              </div>

              {/* Todo Text */}
              <span
                className={`text-lg ${
                  todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
                }`}
              >
                {todo.text}
              </span>
            </li>
          ))}
          {todos.length === 0 && (
            <p className="text-center text-gray-400 mt-4">No tasks yet!</p>
          )}
        </ul>
      </div>
    </main>
  );
}
