import { useState } from "react";

import TaskItem from "./TaskItem";
import TakList from "./TakList";
import TaskStatus from "./TaskStatus";
import TaskForm from "./TaskForm";
import TaskControls from "./TaskControls";
import TaskFilters from "./TaskFilters";

function TaskManager() {
  const [tasks, setTasks] = useState([]);

  const [filter, setFilterTask] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setsortOrder] = useState("asc");

function handleTask(newTask) {
  setTasks((prev) => [...prev, newTask]);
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
    if (filter === "pending") {
      return task.done === false;
    }
    if (filter === "done") {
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

<TaskForm onTask={handleTask}/>
<TaskStatus total={totalCount} done={doneCount} pending={pendingCount}/>
<TaskControls searchQuery={searchQuery} setSearchQuery={setSearchQuery} sortOrder={sortOrder} setsortOrder={setsortOrder}/>


<TaskFilters filter={filter} setFilterTask={setFilterTask}/>
      </div>
      <TakList tasks={finalTask} onDelete={handeleDelete}  onToggle={handeleToggle}/>
    </div>
  );
}

export default TaskManager;
