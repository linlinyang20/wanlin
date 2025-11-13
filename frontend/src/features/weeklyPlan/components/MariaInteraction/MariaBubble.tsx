import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MariaAvatar from './MariaAvatar';
import type { MariaBubbleProps } from '@/types/weeklyPlan';

const MariaBubble: React.FC<MariaBubbleProps> = ({
  message,
  avatarUrl,
  timestamp,
  mood = 'happy',
  showTypingAnimation = false,
}) => {
  const [displayedMessage, setDisplayedMessage] = useState('');
  const [isTyping, setIsTyping] = useState(showTypingAnimation);

  useEffect(() => {
    if (showTypingAnimation) {
      setDisplayedMessage('');
      setIsTyping(true);

      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex <= message.length) {
          setDisplayedMessage(message.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, 30); // 打字速度

      return () => clearInterval(interval);
    } else {
      setDisplayedMessage(message);
      setIsTyping(false);
    }
  }, [message, showTypingAnimation]);

  return (
    <motion.div
      className="flex items-start gap-4 mb-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Maria头像 */}
      <div className="flex-shrink-0">
        <MariaAvatar
          character="maria"
          mood={mood}
          size="medium"
          showWaveAnimation={false}
        />
      </div>

      {/* 消息气泡 */}
      <div className="flex-1">
        <div className="maria-bubble max-w-lg">
          <p className="text-gray-800 leading-relaxed">
            {displayedMessage}
            {isTyping && (
              <motion.span
                className="inline-block ml-1"
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              >
                ▋
              </motion.span>
            )}
          </p>
        </div>

        {/* 时间戳 */}
        {timestamp && (
          <p className="text-xs text-gray-400 mt-1 ml-4">
            {new Date(timestamp).toLocaleTimeString('zh-CN', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default MariaBubble;
