"use client";
import React, { useState, useEffect} from "react";
export default function TodoApp() {
const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    const savedTasks = localStorage.getItem("pinecone-tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("pinecone-tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTask = { id: Date.now(), text: inputValue, completed: false };
    setTasks([...tasks, newTask]);
    setInputValue("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-20 px-4 font-sans text-gray-800">
      {/* The main white card starts here */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-center mb-6 text-slate-800">To-Do list</h1>

        <form onSubmit={addTask} className="flex gap-2 mb-6">
          <input
            type="text"
            className="flex-1 border border-gray-200 rounded-lg px-4 py-2 outline-none focus:border-blue-500 transition-all"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg transition-colors">
            Add
          </button>
        </form>

        <div className="flex gap-4 mb-6 text-sm">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`capitalize transition-all ${
                filter === f ? "text-blue-600 font-bold border-b-2 border-blue-600" : "text-gray-400"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task List - Now inside the white card */}
        <div className="space-y-4 min-h-30">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="w-5 h-5 accent-blue-600 cursor-pointer"
                  />
                  <span className={task.completed ? "line-through text-gray-400" : "text-gray-700"}>
                    {task.text}
                  </span>
                </div>
                <button 
                  onClick={() => deleteTask(task.id)} 
                  className="text-red-400 text-xs hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400 text-sm">No tasks yet. Add one above!</div>
          )}
        </div>

        {/* Now inside the white card */}
        <div className="mt-8 pt-4 border-t border-gray-100 flex justify-between items-center text-[11px] text-gray-400 uppercase font-semibold">
          <span>{tasks.filter(t => t.completed).length} of {tasks.length} completed</span>
          <button 
            onClick={() => setTasks(tasks.filter(t => !t.completed))} 
            className="hover:text-red-500 transition-colors"
          >
            Clear completed
          </button>
        </div>

        <p className="text-center text-[10px] text-gray-300 mt-6 italic">Powered by Pinecone academy</p>
      </div>
    </div>
  );
}