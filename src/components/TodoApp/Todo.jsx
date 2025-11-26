import React from 'react'
import ListTask from './ListTask'
import AddTask from './AddTask'

const Todo = () => {
  return (
    <>
      <div className=' bg-rose-400 p-5 w-100 pl-15 pr-15 gap-5 flex flex-col items-center justify-center rounded-md text-white mt-15'>
        <div><h1 className='text-4xl'>Todo-App</h1></div>
        <div className='mt-5 w-full h-auto'>
          <AddTask/>
        </div>
        {/* List-Task */}
        <div className='w-full h-auto'>
          <ListTask/>
        </div>
      </div>
    </>
  )
}

export default Todo
