import { Routes, Route } from 'react-router-dom'
import PlanCreationWizard from '../features/weeklyPlan/components/PlanCreation'
import PlanView from '../features/weeklyPlan/components/PlanView'

function WeeklyPlanPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Routes>
        <Route path="/create" element={<PlanCreationWizard userId="user123" character="maria" onComplete={() => {}} onCancel={() => {}} />} />
        <Route path="/view/:planId" element={<PlanView />} />
      </Routes>
    </div>
  )
}

export default WeeklyPlanPage
