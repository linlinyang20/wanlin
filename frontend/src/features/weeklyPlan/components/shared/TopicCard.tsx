import React from 'react';
import { motion } from 'framer-motion';
import type { TopicCardProps } from '@/types/weeklyPlan';

const TopicCard: React.FC<TopicCardProps> = ({
  content,
  isSelected,
  isMariaSuggested,
  onClick,
  onDetailsClick,
}) => {
  const getDifficultyStars = (difficulty: string) => {
    const stars = {
      beginner: '⭐',
      intermediate: '⭐⭐',
      advanced: '⭐⭐⭐',
    };
    return stars[difficulty as keyof typeof stars] || '⭐';
  };

  return (
    <motion.div
      className={`card cursor-pointer transition-all hover:shadow-xl ${
        isSelected ? 'ring-4 ring-primary-500 bg-primary-50' : ''
      }`}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Maria推荐徽章 */}
      {isMariaSuggested && (
        <div className="absolute top-4 right-4 bg-maria text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
          <span>⭐</span>
          <span>Maria推荐</span>
        </div>
      )}

      {/* 选中标记 */}
      {isSelected && (
        <motion.div
          className="absolute top-4 left-4 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10 }}
        >
          <span className="text-lg">✓</span>
        </motion.div>
      )}

      {/* 话题标题 */}
      <div className="topic-header mb-4 mt-2">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{content.title}</h3>
        {content.subtitle && (
          <p className="text-sm text-gray-600">{content.subtitle}</p>
        )}
      </div>

      {/* 预览图片 */}
      {content.previewImage && (
        <img
          src={content.previewImage}
          alt={content.title}
          className="w-full h-40 object-cover rounded-lg mb-4"
          onError={(e) => {
            // 如果图片加载失败，使用占位符
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      )}

      {/* 描述 */}
      {content.description && (
        <p className="text-gray-700 mb-4 line-clamp-2">{content.description}</p>
      )}

      {/* 学习内容预览 */}
      {content.vocabularyPreview && content.vocabularyPreview.length > 0 && (
        <div className="learning-preview mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">会学到：</h4>
          <div className="flex flex-wrap gap-2">
            {content.vocabularyPreview.slice(0, 4).map((word, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-sm"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Maria评论 */}
      {content.mariaComment && (
        <div className="maria-comment mb-4 p-3 bg-maria-light rounded-lg">
          <p className="text-sm text-gray-800">
            <strong className="text-maria-dark">Maria说：</strong> "{content.mariaComment}"
          </p>
        </div>
      )}

      {/* 元数据 */}
      <div className="flex items-center justify-between text-sm text-gray-600 border-t pt-3 mt-3">
        <span className="flex items-center gap-1">
          <span>难度：</span>
          <span>{getDifficultyStars(content.difficulty)}</span>
        </span>
        <span className="flex items-center gap-1">
          <span>⏱️</span>
          <span>{content.estimatedMinutes}分钟</span>
        </span>
      </div>

      {/* 查看详情按钮 */}
      {onDetailsClick && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDetailsClick();
          }}
          className="mt-3 w-full text-primary-600 hover:text-primary-700 text-sm font-semibold"
        >
          查看详情 →
        </button>
      )}
    </motion.div>
  );
};

export default TopicCard;
