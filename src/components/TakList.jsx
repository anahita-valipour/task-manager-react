import React from "react";
import TaskItem from "./TaskItem";
function TakList({ tasks, onDelete, onToggle }) {
  if (tasks.length === 0) {
    return <p className="text-center text-sm text-gray-400">no task yet</p>;
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TakList;
