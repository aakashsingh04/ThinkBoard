import HomePage from './pages/HomePage'
import CreateNote from './pages/CreateNote'
import NoteDetail from './pages/NoteDetail'
import { Routes, Route } from 'react-router'
import AuthPage from './pages/AuthPage'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {
  return (
    <div className='relative h-full w-full'>
      <div className='absolute inset-0 -z-10 h-full items-center px-5 py-25 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]' />
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/" element={<ProtectedRoute><HomePage/></ProtectedRoute>} />
        <Route path="/create" element={<ProtectedRoute><CreateNote/></ProtectedRoute>} />
        <Route path="/note/:id" element={<ProtectedRoute><NoteDetail/></ProtectedRoute>} />
      </Routes>
    </div>
  )
}

export default App
