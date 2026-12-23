import React from "react";
import { FaCircleCheck, FaCircleDot, FaTrash } from "react-icons/fa6";
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-white/10 bg-[#2b2a3d] p-3 text-white sm:p-4">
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
          onClick={() => onToggle(task.id)}
          className="cursor-pointer rounded-full p-2 transition hover:bg-white/10"
          aria-label="Toggle done"
        >
          {task.done ? <FaCircleCheck /> : <FaCircleDot />}
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="cursor-pointer rounded-full p-2 transition hover:bg-white/10"
          aria-label="Delete task"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
