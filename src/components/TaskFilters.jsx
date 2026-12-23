import React from 'react'

function TaskFilters({filter,setFilterTask}) {
  return (
         <div className="filters flex items-center justify-between">
          <button
            type="button"
            className={`cursor-pointer rounded-md border px-3 py-1.5 text-sm transition ${
              filter === "all"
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
              filter === "pending"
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
              filter === "done"
                ? "border-violet-600 bg-violet-600 text-white"
                : "border-white/10 bg-[#2b2a3d] text-white hover:bg-white/10"
            }`}
            onClick={() => setFilterTask("done")}
          >
            Done
          </button>
        </div>
  )
}

export default TaskFilters
