import React from 'react'

const ListTask = ({task ,index ,removeTask}) => {
  return (
    <div className=' w-full h-auto border p-2 rounded-md text-lg flex justify-between items-center'>
      <h1 >{task.title}</h1>
      <div className='flex gap-2'>
        <button className='border hover:bg-white hover:text-rose-400 pl-1 pr-1 rounded-sm'>Edit</button>
        <button onClick={() => {removeTask(index)}} className='border hover:bg-white hover:text-rose-400 pl-1 pr-1 rounded-sm'>Delete</button>
      </div>
    </div>
  )
}

export default ListTask
