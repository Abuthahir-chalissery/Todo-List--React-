import React, { useEffect } from 'react'
import ListTask from './ListTask'
import AddTask from './AddTask'
import { useState } from 'react'

const Todo = () => {
  const [tasks, setTasks] = useState([])

  useEffect(()=>{
    document.title=`You have ${tasks.length} pending task(s)`
  })

  const addTask = (title) => {
    const newTask = [...tasks,{title}]
    setTasks(newTask)
    }

    // RemoveTask
    const removeTask = (index) => {
    const newTask = [...tasks]
    newTask.splice(index,1)
    setTasks(newTask)
  }
  return (
    <>
      <div className=' bg-rose-400 p-5 w-100 pl-15 pr-15 gap-3 flex flex-col items-center justify-center rounded-md text-white mt-15'>
        <div><h1 className='text-4xl'>Todo-App</h1></div>
        <div className='mt-5 w-full h-auto'>
          <AddTask addTask = {addTask}/>
        </div>
        {/* List-Task */}
        <div className='w-full h-auto flex flex-col gap-2 mt-4 mb-5'>
          {tasks.map((task,index) => (
            <ListTask task={task} removeTask = {removeTask} index={index} key={index}/>
          ))}
        </div>
      </div>
    </>
  )
}

export default Todo
