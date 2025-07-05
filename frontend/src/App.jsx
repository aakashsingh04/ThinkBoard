import React from 'react'
import HomePage from './pages/HomePage'
import CreateNote from './pages/CreateNote'
import NoteDetail from './pages/NoteDetail'
import { Routes, Route } from 'react-router'
import toast from 'react-hot-toast'

const App = () => {
  return (
    <div className='relative h-full w-full'>
      <div className='absolute inset-0 -z-10 h-full items-center px-5 py-25 [background:radial-gradiant(125%_125%_at_50%_10%, #000_60%, #00FF9D40_10%)]' />
      {/* button using the react-hot-toast library */}
      {/* <button onClick={() => toast.success("congrats")} > Click me </button> */}

      {/* DaisyUi Buttons */}
      {/* <div data-theme="coffee">
        <button className="btn">Button</button>
        <button className="btn btn-outline">Neutral</button>
        <button className="btn btn-primary">Primary</button>
        <button className="btn btn-secondary">Secondary</button>
        <button className="btn btn-accent">Accent</button>
        <button className="btn btn-ghost">Ghost</button>
        <button className="btn btn-link">Link</button>
      </div> */}
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/create" element={<CreateNote/>} />
        <Route path="/note/:id" element={<NoteDetail/>} />
      </Routes>
    </div>
  )
}

export default App
