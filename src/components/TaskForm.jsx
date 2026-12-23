import { useState } from "react";

function TaskForm({ onTask }) {
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  function handleAddTask(e) {
    e.preventDefault();

    const title = newTitle.trim();
    const desc = newDesc.trim();

    if (!title || !desc) {
      alert("لطفاً عنوان و توضیح رو وارد کنید");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      description: desc,
      done: false,
      createdAt: new Date().toLocaleString(),
    };

    onTask(newTask);
    setNewTitle("");
    setNewDesc("");
  }

  return (
    <form onSubmit={handleAddTask} className="flex flex-col gap-2 sm:flex-row">
      <input
        type="text"
        placeholder="Task Title"
        className="min-w-0 flex-1 rounded-md border border-white/10 bg-[#2b2a3d] px-3 py-2 text-sm text-white placeholder:text-gray-400 outline-none focus:border-violet-500"
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Task Description"
        className="min-w-0 flex-1 rounded-md border border-white/10 bg-[#2b2a3d] px-3 py-2 text-sm text-white placeholder:text-gray-400 outline-none focus:border-violet-500"
        value={newDesc}
        onChange={(e) => setNewDesc(e.target.value)}
      />
      <button
        type="submit"
        className="cursor-pointer rounded-md bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
      >
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;