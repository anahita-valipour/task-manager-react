import React from 'react'

function TaskControls({searchQuery,setSearchQuery,sortOrder,setsortOrder}) {
  return (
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
  )
}

export default TaskControls
