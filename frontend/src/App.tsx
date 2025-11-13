import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import WeeklyPlanPage from './pages/WeeklyPlanPage'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/weekly-plan/*" element={<WeeklyPlanPage />} />
      </Routes>
    </div>
  )
}

export default App
