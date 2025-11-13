import axios from 'axios';
import type {
  StartPlanRequest,
  StartPlanResponse,
  TopicOptionsResponse,
  SelectTopicRequest,
  SelectTopicResponse,
  SetIntensityRequest,
  SetIntensityResponse,
  FinalizePlanRequest,
  FinalizePlanResponse,
  UpdateProgressRequest,
  UpdateProgressResponse,
} from '@/types/weeklyPlan';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// =============================================
// Weekly Plan API
// =============================================

export const weeklyPlanApi = {
  // 1. 开始创建计划
  startPlan: async (data: StartPlanRequest): Promise<StartPlanResponse> => {
    const response = await api.post('/weekly-plan/start', data);
    return response.data;
  },

  // 2. 获取话题选项
  getTopics: async (
    category: string,
    params: { user_id: string; session_id: string }
  ): Promise<TopicOptionsResponse> => {
    const response = await api.get(`/weekly-plan/topics/${category}`, { params });
    return response.data;
  },

  // 3. 提交用户选择
  selectTopic: async (data: SelectTopicRequest): Promise<SelectTopicResponse> => {
    const response = await api.post('/weekly-plan/select-topic', data);
    return response.data;
  },

  // 4. 设置学习强度
  setIntensity: async (data: SetIntensityRequest): Promise<SetIntensityResponse> => {
    const response = await api.post('/weekly-plan/set-intensity', data);
    return response.data;
  },

  // 5. 完成计划创建
  finalizePlan: async (data: FinalizePlanRequest): Promise<FinalizePlanResponse> => {
    const response = await api.post('/weekly-plan/finalize', data);
    return response.data;
  },

  // 6. 获取计划详情
  getPlan: async (planId: string, userId: string) => {
    const response = await api.get(`/weekly-plan/${planId}`, {
      params: { user_id: userId },
    });
    return response.data;
  },

  // 7. 更新每日进度
  updateProgress: async (
    planId: string,
    data: UpdateProgressRequest
  ): Promise<UpdateProgressResponse> => {
    const response = await api.post(`/weekly-plan/${planId}/progress`, data);
    return response.data;
  },

  // 9. 获取周末总结
  getSummary: async (planId: string, userId: string) => {
    const response = await api.get(`/weekly-plan/${planId}/summary`, {
      params: { user_id: userId },
    });
    return response.data;
  },
};

// =============================================
// Maria API
// =============================================

export const mariaApi = {
  // 获取Maria互动记录
  getInteractions: async (params: {
    user_id?: string;
    plan_id?: string;
    type?: string;
  }) => {
    const response = await api.get('/maria/interactions', { params });
    return response.data;
  },

  // 创建Maria互动
  createInteraction: async (data: any) => {
    const response = await api.post('/maria/interactions', data);
    return response.data;
  },

  // 响应Maria的互动
  respondToInteraction: async (interactionId: string, response_text: string) => {
    const response = await api.post(`/maria/interactions/${interactionId}/respond`, {
      response: response_text,
    });
    return response.data;
  },

  // 获取每日鼓励
  getDailyEncouragement: async (userId: string) => {
    const response = await api.get('/maria/daily-encouragement', {
      params: { user_id: userId },
    });
    return response.data;
  },

  // 获取庆祝消息
  celebrate: async (type: 'daily' | 'midweek' | 'weekly') => {
    const response = await api.post('/maria/celebration', { type });
    return response.data;
  },
};

export default api;
