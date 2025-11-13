import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MariaBubble } from '../MariaInteraction';
import { StepIndicator, TopicCard } from '../shared';
import type { TopicCategory, ContentOption } from '@/types/weeklyPlan';

interface TopicSelectorProps {
  category: TopicCategory;
  step: number;
  options: ContentOption[];
  mariaRecommendation?: string;
  recommendationReason?: string;
  onSelect: (contentId: string) => void;
  onBack: () => void;
}

const TopicSelector: React.FC<TopicSelectorProps> = ({
  category,
  step,
  options,
  mariaRecommendation,
  recommendationReason,
  onSelect,
  onBack,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(
    mariaRecommendation || null
  );

  // 类别信息
  const categoryInfo = {
    chinese_culture: {
      title: '🇨🇳 中国文化话题',
      intro: '我挑了3个super interesting的！你选一个？😊',
    },
    specialty: {
      title: '🎾 Maria的专业',
      intro: '这周我想教你一些网球相关的中文！🎾',
    },
    daily_life: {
      title: '🏠 生活场景',
      intro: '现在，生活话题你来选！什么对你最实用？🤔',
    },
    language_point: {
      title: '📚 语言知识',
      intro: '最后，一些语言basics! 我看了你的progress...',
    },
  };

  const handleSelect = (contentId: string) => {
    setSelectedId(contentId);
  };

  const handleConfirm = () => {
    if (selectedId) {
      onSelect(selectedId);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <StepIndicator current={step} total={5} />

      <MariaBubble
        message={categoryInfo[category].intro}
        avatarUrl="/avatars/maria.png"
        mood="thoughtful"
        showTypingAnimation={true}
      />

      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-gray-900 mb-6 text-center"
      >
        {categoryInfo[category].title}
      </motion.h2>

      {/* Maria推荐标签 */}
      {mariaRecommendation && recommendationReason && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card bg-maria-light border-2 border-maria max-w-md mx-auto mb-8"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">⭐</span>
            <div>
              <p className="font-semibold text-gray-900">Maria的推荐</p>
              <p className="text-sm text-gray-700">{recommendationReason}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* 话题选项 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {options.map((option, index) => (
          <motion.div
            key={option.contentId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <TopicCard
              content={option}
              isSelected={selectedId === option.contentId}
              isMariaSuggested={option.contentId === mariaRecommendation}
              onClick={() => handleSelect(option.contentId)}
            />
          </motion.div>
        ))}
      </div>

      {/* 自定义想法链接 */}
      <div className="text-center mb-6">
        <button
          className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
          onClick={() => {
            // TODO: 实现自定义想法功能
            alert('自定义想法功能即将上线！');
          }}
        >
          💡 我有别的想法...
        </button>
      </div>

      {/* 按钮 */}
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="btn-secondary">
          ← 返回
        </button>

        <button
          onClick={handleConfirm}
          disabled={!selectedId}
          className="btn-primary"
        >
          确认选择 →
        </button>
      </div>
    </div>
  );
};

export default TopicSelector;
