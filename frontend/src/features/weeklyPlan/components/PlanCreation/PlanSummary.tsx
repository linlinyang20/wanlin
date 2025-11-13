import React from 'react';
import { motion } from 'framer-motion';
import { MariaBubble } from '../MariaInteraction';
import type { TopicCategory } from '@/types/weeklyPlan';

interface PlanSummaryProps {
  selections: Record<TopicCategory, any>;
  intensity: string;
  onConfirm: () => void;
  onBack: () => void;
}

const PlanSummary: React.FC<PlanSummaryProps> = ({
  selections,
  intensity,
  onConfirm,
  onBack,
}) => {
  const categoryTitles = {
    chinese_culture: '🇨🇳 中国文化',
    specialty: '🎾 Maria的专业',
    daily_life: '🏠 生活场景',
    language_point: '📚 语言知识',
  };

  const intensityLabels = {
    light: '轻松 Light',
    moderate: '适中 Moderate',
    challenging: '挑战 Challenging',
  };

  // 计算总时间
  const totalMinutes = Object.values(selections).reduce(
    (sum: number, topic: any) => sum + (topic.estimatedMinutes || 15),
    0
  );

  const getDaysForCategory = (category: TopicCategory) => {
    const daysMap = {
      chinese_culture: ['周一', '周四'],
      specialty: ['周二', '周五'],
      daily_life: ['周三', '周六'],
      language_point: ['周日'],
    };
    return daysMap[category] || [];
  };

  return (
    <div className="max-w-4xl mx-auto">
      <MariaBubble
        message="Perfect! Let me看一下我们的plan... OMG this looks AMAZING! 你确定要这样安排吗？"
        avatarUrl="/avatars/maria.png"
        mood="excited"
        showTypingAnimation={true}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card mb-8"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          📋 你的每周学习计划
        </h2>

        {/* 强度显示 */}
        <div className="bg-primary-50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-gray-700 font-semibold">学习强度：</span>
            <span className="text-primary-700 font-bold text-lg">
              {intensityLabels[intensity as keyof typeof intensityLabels] || intensity}
            </span>
          </div>
        </div>

        {/* 话题列表 */}
        <div className="space-y-4 mb-6">
          {Object.entries(selections).map(([category, topic]: [string, any], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900">
                      {categoryTitles[category as TopicCategory]}
                    </h3>
                    {topic.mariaSuggested && (
                      <span className="text-xs bg-maria text-white px-2 py-1 rounded-full">
                        Maria推荐
                      </span>
                    )}
                  </div>
                  <p className="text-lg text-gray-800 font-medium mb-2">
                    {topic.title}
                  </p>
                  {topic.subtitle && (
                    <p className="text-sm text-gray-600 mb-2">{topic.subtitle}</p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>📅 {getDaysForCategory(category as TopicCategory).join('、')}</span>
                    <span>⏱️ {topic.estimatedMinutes || 15}分钟</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 统计信息 */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4 text-center">
            本周学习统计
          </h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-3xl font-bold text-primary-600">4</p>
              <p className="text-sm text-gray-600">个话题</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-600">7</p>
              <p className="text-sm text-gray-600">天学习</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary-600">{totalMinutes}</p>
              <p className="text-sm text-gray-600">总分钟</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Maria的鼓励 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="card bg-maria-light border-2 border-maria mb-8 text-center"
      >
        <p className="text-lg text-gray-800">
          <strong>Maria：</strong>I'm SO excited about这个plan!
          我们一起加油，make it happen! 💪✨
        </p>
      </motion.div>

      {/* 按钮 */}
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="btn-secondary">
          ← 修改计划
        </button>

        <button onClick={onConfirm} className="btn-primary btn-large">
          确认并开始 🚀
        </button>
      </div>
    </div>
  );
};

export default PlanSummary;
