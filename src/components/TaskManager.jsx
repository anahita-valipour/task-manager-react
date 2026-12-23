import { useState } from "react";

import TaskItem from "./TaskItem";
import TakList from "./TakList";
import TaskStatus from "./TaskStatus";

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [filterTask, setFilterTask] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setsortOrder] = useState("asc");

  function handleTask(e) {
    e.preventDefault();
    const title = newTitle.trim();
    const desc = newDesc.trim();
    if (!title || !desc) {
      alert("task write");
      return;
    }
    const newTask = {
      id: Date.now(),
      title: title,
      description: desc,
      done: false,
      createAt: new Date().toLocaleString(),
    };
    setTasks((prev) => [...prev, newTask]);
    setNewTitle("");
    setNewDesc("");
  }
  function handeleToggle(taskId) {
    const taskUpdate = tasks.map((task) =>
      task.id === taskId ? { ...task, done: !task.done } : task,
    );
    setTasks(taskUpdate);
  }
  function handeleDelete(taskId) {
    const taskUpdate = tasks.filter((task) => task.id !== taskId);
    setTasks(taskUpdate);
  }

  const filterdtask = tasks.filter((task) => {
    if (filterTask === "pending") {
      return task.done === false;
    }
    if (filterTask === "done") {
      return task.done === true;
    }
    return true;
  });

  const searchTask = filterdtask.filter(
    (task) =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const finalTask = searchTask.sort((a, b) => {
    if (sortOrder === "asc") {
      return a.id - b.id;
    } else {
      return b.id - a.id;
    }
  });
  const totalCount=filterdtask.length
  const doneCount=filterdtask.filter((t) => t.done).length
  const pendingCount=filterdtask.filter((t) =>! t.done).length

  return (
    <div className="min-h-screen bg-[#1e1e2e] px-4 py-10 sm:py-16">
      <div className="mx-auto mb-4 flex w-full max-w-lg flex-col gap-4">
        <form onSubmit={handleTask} className="flex flex-col gap-2 sm:flex-row">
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

<TaskStatus total={totalCount} done={doneCount} pending={pendingCount}/>
        <div className="task-controls flex gap-3">
          <input
            type="text"
            placeholder="Search tasks ..."
            className="min-w-0 flex-1 rounded-md border border-white/10 bg-[#2b2a3d] px-3 py-2 text-sm text-white placeholder:text-gray-400 outline-none focus:border-violet-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="cursor-pointer rounded-md border border-white/30 bg-[#1e1e2e] px-2 py-1 text-xs font-medium text-white outline-none"
            value={sortOrder}
            onChange={(e) => setsortOrder(e.target.value)}
          >
            <option value="asc">oldest first</option>
            <option value="desc">newest first</option>
          </select>
        </div>

        <div className="filters flex items-center justify-between">
          <button
            type="button"
            className={`cursor-pointer rounded-md border px-3 py-1.5 text-sm transition ${
              filterTask === "all"
                ? "border-violet-600 bg-violet-600 text-white"
                : "border-white/10 bg-[#2b2a3d] text-white hover:bg-white/10"
            }`}
            onClick={() => setFilterTask("all")}
          >
            All
          </button>
          <button
            type="button"
            className={`cursor-pointer rounded-md border px-3 py-1.5 text-sm transition ${
              filterTask === "pending"
                ? "border-violet-600 bg-violet-600 text-white"
                : "border-white/10 bg-[#2b2a3d] text-white hover:bg-white/10"
            }`}
            onClick={() => setFilterTask("pending")}
          >
            Pending
          </button>
          <button
            type="button"
            className={`cursor-pointer rounded-md border px-3 py-1.5 text-sm transition ${
              filterTask === "done"
                ? "border-violet-600 bg-violet-600 text-white"
                : "border-white/10 bg-[#2b2a3d] text-white hover:bg-white/10"
            }`}
            onClick={() => setFilterTask("done")}
          >
            Done
          </button>
        </div>
      </div>
      <TakList tasks={finalTask} onDelete={handeleDelete}  onToggle={handeleToggle}/>
    </div>
  );
}

export default TaskManager;
