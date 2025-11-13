// =============================================
// TypeScript类型定义 - Weekly Learning Plan
// =============================================

export type TopicCategory =
  | 'chinese_culture'
  | 'specialty'
  | 'daily_life'
  | 'language_point';

export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export type IntensityLevel = 'light' | 'moderate' | 'challenging';

export type InteractionType =
  | 'plan_creation'
  | 'daily_encouragement'
  | 'midweek_checkin'
  | 'completion_celebration'
  | 'gentle_reminder';

export type MariaMood = 'happy' | 'excited' | 'thoughtful' | 'proud';

// =============================================
// 计划相关类型
// =============================================

export interface WeeklyPlan {
  planId: string;
  userId: string;
  character: string;
  weekInfo: {
    startDate: string;
    endDate: string;
    createdAt: string;
  };
  topics: PlanTopic[];
  progress: PlanProgress;
  isCompleted: boolean;
  userIntensity?: IntensityLevel;
}

export interface PlanTopic {
  topicId: string;
  category: TopicCategory;
  title: string;
  subtitle?: string;
  contentId: string;
  selectedBy: 'user' | 'maria' | 'system';
  mariaComment?: string;
  mariaSuggested: boolean;
  assignedDays: DayOfWeek[];
  estimatedMinutes: number;
  isCompleted: boolean;
  completedAt?: string;
}

export interface PlanProgress {
  daysCompleted: number;
  totalDays: number;
  completionRate: number;
  stats: {
    newWords: number;
    conversations: number;
    totalMinutes: number;
  };
}

// =============================================
// 内容库类型
// =============================================

export interface ContentOption {
  contentId: string;
  category: TopicCategory;
  subCategory?: string;
  title: string;
  subtitle?: string;
  description: string;
  vocabularyPreview?: string[];
  keyPhrases?: string[];
  grammarPoints?: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  tags?: string[];
  mariaComment?: string;
  mariaUseCase?: string;
  previewImage?: string;
}

// =============================================
// Maria互动类型
// =============================================

export interface MariaInteraction {
  interactionId: string;
  type: InteractionType;
  message: string;
  context?: Record<string, any>;
  createdAt: string;
  userResponded: boolean;
  userResponse?: string;
}

// =============================================
// API请求/响应类型
// =============================================

export interface StartPlanRequest {
  userId: string;
  character: string;
}

export interface StartPlanResponse {
  sessionId: string;
  status: 'started';
  currentStep: number;
  totalSteps: number;
  mariaGreeting: {
    message: string;
    avatarUrl: string;
  };
}

export interface TopicOptionsResponse {
  category: TopicCategory;
  options: ContentOption[];
  mariaRecommendation?: string;
  recommendationReason?: string;
}

export interface SelectTopicRequest {
  sessionId: string;
  userId: string;
  category: TopicCategory;
  selectedContentId: string;
  selectionSource: 'user' | 'maria_recommendation';
}

export interface SelectTopicResponse {
  status: 'success';
  currentStep: number;
  nextCategory?: TopicCategory;
  progress: {
    completedSteps: number;
    totalSteps: number;
  };
}

export interface SetIntensityRequest {
  sessionId: string;
  userId: string;
  intensity: IntensityLevel;
}

export interface SetIntensityResponse {
  status: 'success';
  adjustedSchedule: {
    dailyMinutes: number;
    tasksPerDay: number;
  };
}

export interface FinalizePlanRequest {
  sessionId: string;
  userId: string;
}

export interface FinalizePlanResponse {
  planId: string;
  weekStartDate: string;
  weekEndDate: string;
  topics: Array<{
    category: TopicCategory;
    title: string;
    days: DayOfWeek[];
    estimatedMinutes: number;
  }>;
  schedule: Record<DayOfWeek, TopicCategory[]>;
  mariaCelebration: {
    message: string;
    animation: string;
  };
}

export interface UpdateProgressRequest {
  userId: string;
  date: string;
  topicId: string;
  completed: boolean;
  studyData: {
    newWordsCount: number;
    conversationsCount: number;
    studyMinutes: number;
  };
  difficultyRating?: number;
}

export interface UpdateProgressResponse {
  status: 'success';
  updatedProgress: {
    daysCompleted: number;
    completionRate: number;
  };
  mariaReaction?: {
    type: string;
    message: string;
  };
}

// =============================================
// 组件Props类型
// =============================================

export interface PlanCreationWizardProps {
  userId: string;
  character: string;
  onComplete: (plan: WeeklyPlan) => void;
  onCancel: () => void;
}

export interface IntensitySelectorProps {
  onSelect: (intensity: IntensityLevel) => void;
  mariaComment: string;
}

export interface TopicSelectorProps {
  category: TopicCategory;
  options: ContentOption[];
  mariaRecommendation?: string;
  recommendationReason?: string;
  onSelect: (contentId: string) => void;
  onBack: () => void;
  onCustomIdea: () => void;
}

export interface TopicCardProps {
  content: ContentOption;
  isSelected: boolean;
  isMariaSuggested: boolean;
  onClick: () => void;
  onDetailsClick?: () => void;
}

export interface MariaBubbleProps {
  message: string;
  avatarUrl: string;
  timestamp?: string;
  mood?: MariaMood;
  showTypingAnimation?: boolean;
}

export interface MariaAvatarProps {
  character: string;
  mood?: MariaMood;
  size?: 'small' | 'medium' | 'large';
  showWaveAnimation?: boolean;
}

export interface WeekTimelineProps {
  plan: WeeklyPlan;
  currentDate: string;
  onDayClick: (date: string) => void;
}

export interface DailyTaskCardProps {
  date: string;
  dayOfWeek: DayOfWeek;
  tasks: PlanTopic[];
  isCompleted: boolean;
  isCurrent: boolean;
  onStartTask: (topicId: string) => void;
}

export interface StepIndicatorProps {
  current: number;
  total: number;
}
