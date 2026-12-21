import { useState } from "react";
import { FaCircleCheck, FaCircleDot, FaTrash } from "react-icons/fa6";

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

        <div className="task-states flex items-center justify-between rounded-lg bg-[#2b2a3d] px-4 py-3 text-sm font-bold text-white sm:px-8">
          <span>Total:{filterdtask.length}</span>
          <span>Done:{filterdtask.filter((t) => t.done).length}</span>
          <span>Pending:{filterdtask.filter((t) => !t.done).length}</span>
        </div>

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

      {tasks.length === 0 ? (
        <p className="text-center text-sm text-gray-400">no task yet</p>
      ) : (
        <div className="mx-auto flex w-full max-w-lg flex-col gap-2">
          {finalTask.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between gap-3 rounded-md border border-white/10 bg-[#2b2a3d] p-3 text-white sm:p-4"
            >
              <div className="flex min-w-0 flex-col gap-1.5 sm:gap-2">
                <h3 className="truncate text-base font-bold sm:text-lg">
                  {task.title}
                </h3>
                <p className="text-sm sm:text-base">{task.description}</p>
                <small className="text-[11px] text-gray-400 sm:text-xs">
                  {task.createAt}
                </small>
              </div>

              <div className="flex shrink-0 items-center gap-1 sm:gap-3">
                <button
                  type="button"
                  onClick={() => handeleToggle(task.id)}
                  className="cursor-pointer rounded-full p-2 transition hover:bg-white/10"
                  aria-label="Toggle done"
                >
                  {task.done ? <FaCircleCheck /> : <FaCircleDot />}
                </button>
                <button
                  type="button"
                  onClick={() => handeleDelete(task.id)}
                  className="cursor-pointer rounded-full p-2 transition hover:bg-white/10"
                  aria-label="Delete task"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskManager;