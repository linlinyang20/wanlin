import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          万林 Wanlin
        </h1>
        <p className="text-2xl text-gray-600 mb-8">
          Weekly Learning Plan with Maria
        </p>

        <div className="space-y-4">
          <Link
            to="/weekly-plan/create"
            className="btn-primary btn-large inline-block"
          >
            开始规划这周的学习 →
          </Link>

          <div className="text-sm text-gray-500">
            <p>和Maria一起制定你的每周学习计划</p>
            <p>4个话题 · 7天挑战 · 个性化学习</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
