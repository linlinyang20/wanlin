import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WelcomeScreen from './WelcomeScreen';
import IntensitySelector from './IntensitySelector';
import TopicSelector from './TopicSelector';
import PlanSummary from './PlanSummary';
import { MariaCelebration } from '../MariaInteraction';
import { weeklyPlanApi } from '../../api/planApi';
import type {
  IntensityLevel,
  TopicCategory,
  ContentOption,
  PlanCreationWizardProps,
} from '@/types/weeklyPlan';

const PlanCreationWizard: React.FC<PlanCreationWizardProps> = ({
  userId,
  character,
  onComplete,
  onCancel,
}) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [intensity, setIntensity] = useState<IntensityLevel | null>(null);
  const [selections, setSelections] = useState<Record<string, any>>({});
  const [topicOptions, setTopicOptions] = useState<Record<string, ContentOption[]>>({});
  const [recommendations, setRecommendations] = useState<
    Record<string, { recommendation: string; reason: string }>
  >({});
  const [showCelebration, setShowCelebration] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const categories: TopicCategory[] = [
    'chinese_culture',
    'specialty',
    'daily_life',
    'language_point',
  ];

  // 步骤定义
  const steps = ['welcome', 'intensity', ...categories, 'summary'];

  useEffect(() => {
    // 初始化会话
    const initSession = async () => {
      try {
        const response = await weeklyPlanApi.startPlan({
          userId,
          character,
        });
        setSessionId(response.sessionId);
      } catch (error) {
        console.error('Failed to start plan:', error);
        alert('初始化失败，请重试');
      }
    };

    initSession();
  }, [userId, character]);

  const handleStart = async () => {
    setCurrentStep(1); // 移动到强度选择
  };

  const handleIntensitySelect = async (selectedIntensity: IntensityLevel) => {
    setIntensity(selectedIntensity);

    if (sessionId) {
      try {
        await weeklyPlanApi.setIntensity({
          sessionId,
          userId,
          intensity: selectedIntensity,
        });
      } catch (error) {
        console.error('Failed to set intensity:', error);
      }
    }

    setCurrentStep(2); // 移动到第一个话题选择
  };

  const loadTopicOptions = async (category: TopicCategory) => {
    if (topicOptions[category]) return; // 已加载

    if (!sessionId) return;

    setIsLoading(true);
    try {
      const response = await weeklyPlanApi.getTopics(category, {
        user_id: userId,
        session_id: sessionId,
      });

      setTopicOptions((prev) => ({
        ...prev,
        [category]: response.options,
      }));

      if (response.mariaRecommendation) {
        setRecommendations((prev) => ({
          ...prev,
          [category]: {
            recommendation: response.mariaRecommendation,
            reason: response.recommendationReason || '',
          },
        }));
      }
    } catch (error) {
      console.error('Failed to load topic options:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTopicSelect = async (category: TopicCategory, contentId: string) => {
    if (!sessionId) return;

    // 找到选中的内容详情
    const selectedContent = topicOptions[category]?.find(
      (opt) => opt.contentId === contentId
    );

    setSelections((prev) => ({
      ...prev,
      [category]: {
        ...selectedContent,
        mariaSuggested:
          contentId === recommendations[category]?.recommendation,
      },
    }));

    try {
      await weeklyPlanApi.selectTopic({
        sessionId,
        userId,
        category,
        selectedContentId: contentId,
        selectionSource:
          contentId === recommendations[category]?.recommendation
            ? 'maria_recommendation'
            : 'user',
      });
    } catch (error) {
      console.error('Failed to select topic:', error);
    }

    // 移动到下一步
    const nextStepIndex = currentStep + 1;
    setCurrentStep(nextStepIndex);

    // 如果下一步是话题选择，预加载选项
    if (nextStepIndex < steps.length - 1) {
      const nextCategory = categories[nextStepIndex - 2];
      if (nextCategory) {
        loadTopicOptions(nextCategory);
      }
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  const handleFinalize = async () => {
    if (!sessionId) return;

    setIsLoading(true);
    try {
      const response = await weeklyPlanApi.finalizePlan({
        sessionId,
        userId,
      });

      setShowCelebration(true);

      // 延迟后跳转到计划视图
      setTimeout(() => {
        navigate(`/weekly-plan/view/${response.planId}`);
        onComplete({
          planId: response.planId,
          userId,
          character,
          weekInfo: {
            startDate: response.weekStartDate,
            endDate: response.weekEndDate,
            createdAt: new Date().toISOString(),
          },
          topics: [],
          progress: {
            daysCompleted: 0,
            totalDays: 7,
            completionRate: 0,
            stats: {
              newWords: 0,
              conversations: 0,
              totalMinutes: 0,
            },
          },
          isCompleted: false,
        });
      }, 3000);
    } catch (error) {
      console.error('Failed to finalize plan:', error);
      alert('创建计划失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  // 根据当前步骤渲染相应组件
  const renderStep = () => {
    const stepName = steps[currentStep];

    switch (stepName) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} character={character} />;

      case 'intensity':
        return (
          <IntensitySelector onSelect={handleIntensitySelect} onBack={handleBack} />
        );

      case 'chinese_culture':
      case 'specialty':
      case 'daily_life':
      case 'language_point':
        const category = stepName as TopicCategory;
        const categoryIndex = categories.indexOf(category);

        // 确保选项已加载
        if (!topicOptions[category]) {
          loadTopicOptions(category);
          return (
            <div className="text-center py-20">
              <div className="text-2xl">加载中...</div>
            </div>
          );
        }

        return (
          <TopicSelector
            category={category}
            step={categoryIndex + 2}
            options={topicOptions[category] || []}
            mariaRecommendation={recommendations[category]?.recommendation}
            recommendationReason={recommendations[category]?.reason}
            onSelect={(contentId) => handleTopicSelect(category, contentId)}
            onBack={handleBack}
          />
        );

      case 'summary':
        return (
          <PlanSummary
            selections={selections}
            intensity={intensity || 'moderate'}
            onConfirm={handleFinalize}
            onBack={handleBack}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-8">
      {renderStep()}

      {/* 庆祝弹窗 */}
      {showCelebration && (
        <MariaCelebration
          message="Perfect! I love这个plan! 我们一起加油吧！💕"
          animation="high_five"
        />
      )}

      {/* Loading覆盖层 */}
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="text-2xl mb-2">✨</div>
            <p className="text-gray-700">创建你的计划中...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanCreationWizard;
