import React from 'react';
import { motion } from 'framer-motion';
import type { MariaAvatarProps } from '@/types/weeklyPlan';

const MariaAvatar: React.FC<MariaAvatarProps> = ({
  character = 'maria',
  mood = 'happy',
  size = 'medium',
  showWaveAnimation = false,
}) => {
  const sizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-20 h-20',
    large: 'w-32 h-32',
  };

  const moodColors = {
    happy: 'from-yellow-300 to-yellow-400',
    excited: 'from-pink-300 to-pink-400',
    thoughtful: 'from-purple-300 to-purple-400',
    proud: 'from-green-300 to-green-400',
  };

  return (
    <motion.div
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${moodColors[mood]} flex items-center justify-center shadow-lg relative`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* 简单的Maria头像 - 使用emoji或文字 */}
      <div className="text-4xl">
        {character === 'maria' ? '🎾' : '👤'}
      </div>

      {/* 挥手动画 */}
      {showWaveAnimation && (
        <motion.div
          className="absolute -right-2 -top-2 text-2xl"
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          👋
        </motion.div>
      )}

      {/* 心情指示器 */}
      {mood === 'excited' && (
        <motion.div
          className="absolute -bottom-1 -right-1 text-xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
        >
          ✨
        </motion.div>
      )}

      {mood === 'proud' && (
        <motion.div
          className="absolute -top-1 -right-1 text-xl"
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          ⭐
        </motion.div>
      )}
    </motion.div>
  );
};

export default MariaAvatar;
