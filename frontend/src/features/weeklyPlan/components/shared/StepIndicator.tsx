import React from 'react';
import { motion } from 'framer-motion';
import type { StepIndicatorProps } from '@/types/weeklyPlan';

const StepIndicator: React.FC<StepIndicatorProps> = ({ current, total }) => {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {Array.from({ length: total }, (_, i) => i + 1).map((step) => {
        const isActive = step === current;
        const isCompleted = step < current;

        return (
          <div key={step} className="flex items-center">
            <motion.div
              className={`relative flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all ${
                isActive
                  ? 'bg-primary-500 text-white scale-110 shadow-lg'
                  : isCompleted
                  ? 'bg-primary-200 text-primary-700'
                  : 'bg-gray-200 text-gray-500'
              }`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: isActive ? 1.1 : 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {isCompleted ? (
                <span className="text-lg">✓</span>
              ) : (
                <span>{step}</span>
              )}

              {/* 激活状态的脉冲效果 */}
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-primary-500"
                  initial={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
              )}
            </motion.div>

            {/* 连接线 */}
            {step < total && (
              <div
                className={`h-1 w-8 mx-1 rounded transition-colors ${
                  step < current ? 'bg-primary-300' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;
