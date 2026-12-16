import { useState } from "react";
import { FaCircleCheck, FaCircleDot, FaTrash } from "react-icons/fa6";

function TaskManager() {
  const [tasks,setTasks] = useState([
    {
      id: 1,
      title: "Watch lesson",
      description: "Note 3 key points",
      done: false,
      createAt: new Date().toLocaleString(),
    },
    {
      id: 2,
      title: "Do exercise",
      description: "20-min challenge",
      done: true,
      createAt: new Date().toLocaleString(),
    },
    {
      id: 3,
      title: "Mini project",
      description: "Apply today's points",
      done: false,
      createAt: new Date().toLocaleString(),
    },
    {
      id: 4,
      title: "Refactor",
      description: "Names + less repetition",
      done: false,
      createAt: new Date().toLocaleString(),
    },
  ]);

  return (
    <div className="min-h-screen bg-[#1e1e2e] px-4 py-10 sm:py-16">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-2">
        {tasks.map((task) => (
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
                className="cursor-pointer rounded-full p-2 transition hover:bg-white/10"
                aria-label="Toggle done"
              >
                {task.done ? <FaCircleCheck /> : <FaCircleDot />}
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full p-2 transition hover:bg-white/10"
                aria-label="Delete task"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskManager;