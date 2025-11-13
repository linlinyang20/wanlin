import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { weeklyPlanApi } from '../../api/planApi';
import type { WeeklyPlan } from '@/types/weeklyPlan';

const PlanView: React.FC = () => {
  const { planId } = useParams<{ planId: string }>();
  const [plan, setPlan] = useState<WeeklyPlan | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPlan = async () => {
      if (!planId) return;

      try {
        const response = await weeklyPlanApi.getPlan(planId, 'user123');
        setPlan(response);
      } catch (error) {
        console.error('Failed to load plan:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPlan();
  }, [planId]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-xl text-gray-700">加载计划中...</p>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">😕</div>
          <p className="text-xl text-gray-700">找不到计划</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="card mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          你的每周学习计划
        </h1>
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <span className="font-semibold">开始日期：</span>
            {plan.weekInfo.startDate}
          </div>
          <div>
            <span className="font-semibold">结束日期：</span>
            {plan.weekInfo.endDate}
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">学习话题</h2>
        <div className="space-y-4">
          {plan.topics?.map((topic) => (
            <div
              key={topic.topicId}
              className="bg-gray-50 rounded-lg p-4"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {topic.title}
              </h3>
              {topic.subtitle && (
                <p className="text-gray-600 mb-2">{topic.subtitle}</p>
              )}
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>📅 {topic.assignedDays.join('、')}</span>
                <span>⏱️ {topic.estimatedMinutes}分钟</span>
                {topic.isCompleted && (
                  <span className="text-green-600">✓ 已完成</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlanView;
