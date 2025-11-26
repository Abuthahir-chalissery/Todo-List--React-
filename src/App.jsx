import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './components/TodoApp/Todo.css'
import Todo from './components/TodoApp/Todo'

function App() {

  return (
    <div className='w-full h-screen bg-red-50 flex flex-col items-center '>
      <Todo/>
    </div>
  )
}

export default App
