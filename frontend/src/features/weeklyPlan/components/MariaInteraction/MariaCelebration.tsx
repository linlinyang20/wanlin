import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MariaAvatar from './MariaAvatar';

interface MariaCelebrationProps {
  message: string;
  animation?: string;
  onClose?: () => void;
}

const MariaCelebration: React.FC<MariaCelebrationProps> = ({
  message,
  animation = 'high_five',
  onClose,
}) => {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-3xl p-8 max-w-md w-full text-center relative"
          initial={{ scale: 0.5, y: 100 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.5, y: 100 }}
          transition={{ type: 'spring', damping: 15 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* 庆祝动画效果 */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                initial={{
                  x: '50%',
                  y: '50%',
                  opacity: 1,
                }}
                animate={{
                  x: `${50 + (Math.random() - 0.5) * 200}%`,
                  y: `${50 + (Math.random() - 0.5) * 200}%`,
                  opacity: 0,
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.05,
                }}
              >
                {['🎉', '✨', '🎊', '💫', '⭐'][Math.floor(Math.random() * 5)]}
              </motion.div>
            ))}
          </div>

          {/* Maria头像 */}
          <motion.div
            className="flex justify-center mb-6"
            animate={{
              rotate: [0, -10, 10, -10, 10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 0.6,
              times: [0, 0.2, 0.4, 0.6, 0.8, 1],
            }}
          >
            <MariaAvatar character="maria" mood="proud" size="large" />
          </motion.div>

          {/* 庆祝消息 */}
          <motion.h2
            className="text-2xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {animation === 'high_five' && '🙌 High Five!'}
            {animation === 'week_complete' && '🏆 Week Complete!'}
            {animation === 'daily_complete' && '⭐ Amazing!'}
          </motion.h2>

          <motion.p
            className="text-lg text-gray-700 mb-6 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {message}
          </motion.p>

          {/* 关闭按钮 */}
          {onClose && (
            <motion.button
              className="btn-primary"
              onClick={onClose}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              太棒了！Continue →
            </motion.button>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MariaCelebration;
