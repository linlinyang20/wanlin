import React from 'react';
import { motion } from 'framer-motion';
import MariaAvatar from '../MariaInteraction/MariaAvatar';

interface WelcomeScreenProps {
  onStart: () => void;
  character: string;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStart,
  character,
}) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
      {/* 标题动画 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          一起规划这周的学习吧！
        </h1>
        <p className="text-2xl text-gray-600">Let's Plan Our Week!</p>
      </motion.div>

      {/* Maria头像 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-6"
      >
        <MariaAvatar
          character={character}
          mood="excited"
          size="large"
          showWaveAnimation={true}
        />
      </motion.div>

      {/* Maria消息 */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="card max-w-md mx-auto mb-8 text-center"
      >
        <p className="text-lg text-gray-800 leading-relaxed">
          嘿！Grab a coffee，我们一起decide这周学什么吧～
          <br />
          你的意见很重要！
        </p>
      </motion.div>

      {/* 说明 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="card max-w-lg mx-auto mb-8 bg-blue-50"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          这周我们会一起选择：
        </h3>
        <ul className="space-y-3 mb-4">
          <li className="flex items-center text-gray-700 text-lg">
            <span className="mr-3">🇨🇳</span>
            <span>中国文化话题</span>
          </li>
          <li className="flex items-center text-gray-700 text-lg">
            <span className="mr-3">🎾</span>
            <span>Maria的专业领域</span>
          </li>
          <li className="flex items-center text-gray-700 text-lg">
            <span className="mr-3">🏠</span>
            <span>生活实用话题</span>
          </li>
          <li className="flex items-center text-gray-700 text-lg">
            <span className="mr-3">📚</span>
            <span>语言知识点</span>
          </li>
        </ul>
        <p className="text-sm text-gray-600 text-center">
          ⏱️ 大约需要：5-10分钟
        </p>
      </motion.div>

      {/* CTA按钮 */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="btn-primary btn-large"
        onClick={onStart}
      >
        Let's Go! 开始吧 →
      </motion.button>
    </div>
  );
};

export default WelcomeScreen;
