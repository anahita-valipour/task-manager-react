import React from 'react'

function TaskStatus({total,done,pending}) {
  return (

        <div className="task-states flex items-center justify-between rounded-lg bg-[#2b2a3d] px-4 py-3 text-sm font-bold text-white sm:px-8">
          <span>Total:{total}</span>
          <span>Done:{done}</span>
          <span>Pending:{pending}</span>
        </div>
  )
}

export default TaskStatus
