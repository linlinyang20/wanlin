import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MariaBubble } from '../MariaInteraction';
import { StepIndicator } from '../shared';
import type { IntensityLevel } from '@/types/weeklyPlan';

interface IntensitySelectorProps {
  onSelect: (intensity: IntensityLevel) => void;
  onBack: () => void;
}

const IntensitySelector: React.FC<IntensitySelectorProps> = ({
  onSelect,
  onBack,
}) => {
  const [selectedIntensity, setSelectedIntensity] = useState<IntensityLevel | null>(null);

  const intensityOptions = [
    {
      level: 'light' as IntensityLevel,
      title: 'Light 轻松',
      emoji: '🌤️',
      description: '每天10-15分钟，压力小',
      details: [
        '适合busy的日子',
        '每天1个小任务',
        'Perfect for beginners',
      ],
      mariaComment: '这个节奏很舒服，不会feel overwhelmed!',
    },
    {
      level: 'moderate' as IntensityLevel,
      title: 'Moderate 适中',
      emoji: '⚡',
      description: '每天15-20分钟，平衡学习',
      details: [
        '最popular的选择',
        '每天1-2个任务',
        'Good progress without stress',
      ],
      mariaComment: '这是most people的选择，very balanced!',
    },
    {
      level: 'challenging' as IntensityLevel,
      title: 'Challenging 挑战',
      emoji: '🔥',
      description: '每天20-30分钟，快速进步',
      details: [
        '适合motivated learners',
        '每天2个任务',
        'Fast progress guaranteed',
      ],
      mariaComment: 'Wow! I love你的enthusiasm! Let\'s crush it!',
    },
  ];

  const handleSelect = (intensity: IntensityLevel) => {
    setSelectedIntensity(intensity);
  };

  const handleConfirm = () => {
    if (selectedIntensity) {
      onSelect(selectedIntensity);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <StepIndicator current={1} total={5} />

      <MariaBubble
        message="首先，tell me你这周想要什么样的学习强度？别担心，我们可以随时adjust!"
        avatarUrl="/avatars/maria.png"
        mood="thoughtful"
        showTypingAnimation={true}
      />

      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-gray-900 mb-8 text-center"
      >
        选择你的学习强度
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {intensityOptions.map((option, index) => {
          const isSelected = selectedIntensity === option.level;

          return (
            <motion.div
              key={option.level}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                className={`card cursor-pointer transition-all hover:shadow-xl h-full ${
                  isSelected ? 'ring-4 ring-primary-500 bg-primary-50' : ''
                }`}
                onClick={() => handleSelect(option.level)}
              >
                {/* 选中标记 */}
                {isSelected && (
                  <motion.div
                    className="absolute top-4 right-4 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 10 }}
                  >
                    <span className="text-lg">✓</span>
                  </motion.div>
                )}

                {/* Emoji */}
                <div className="text-6xl text-center mb-4">{option.emoji}</div>

                {/* 标题 */}
                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                  {option.title}
                </h3>

                {/* 描述 */}
                <p className="text-gray-600 text-center mb-4">
                  {option.description}
                </p>

                {/* 详情列表 */}
                <ul className="space-y-2 mb-4">
                  {option.details.map((detail, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-700">
                      <span className="mr-2 text-primary-500">✓</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Maria评论 */}
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="maria-comment p-3 bg-maria-light rounded-lg mt-4"
                  >
                    <p className="text-sm text-gray-800">
                      <strong className="text-maria-dark">Maria：</strong>{' '}
                      {option.mariaComment}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 按钮 */}
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="btn-secondary">
          ← 返回
        </button>

        <button
          onClick={handleConfirm}
          disabled={!selectedIntensity}
          className="btn-primary"
        >
          确认选择 →
        </button>
      </div>
    </div>
  );
};

export default IntensitySelector;
