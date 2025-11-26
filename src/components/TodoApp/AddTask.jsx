import React from 'react'

const AddTask = () => {
  return (
    <>
        <div className='border-2 rounded-md flex justify-between items-center'>
            <input className=' outline-none pl-2 text-white text-base capitalize ' placeholder='type here...'  type="text" spaceholder='Enter here...' />
            <button className=' border-l-2 p-1  cursor-pointer hover:bg-white hover:text-rose-400 '>Add Task</button>
        </div>
    </>
  )
}

export default AddTask
