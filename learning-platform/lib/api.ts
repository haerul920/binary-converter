// API Client for internal endpoints

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  timestamp: string;
}

export interface Recommendation {
  id: string;
  title: string;
  type: 'video' | 'article' | 'exercise';
  estimatedTimeMin: number;
  reason: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  choices: { id: string; text: string }[];
  correctChoiceId?: string;
  timeLimitSec: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  score: number;
  streak: number;
  avatarUrl?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  progress: Record<string, number>;
  badges: { id: string; name: string; earnedAt: string; icon: string }[];
  streak: number;
  totalPoints: number;
}

export interface ScheduleSlot {
  date: string;
  start: string;
  end: string;
  courseId: string;
  task: string;
}

class ApiClient {
  private baseUrl = '/api';

  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
  }

  async getRecommendations(params: {
    userId: string;
    courseId?: string;
    progress: number;
    preferences?: {
      topics: string[];
      difficulty: 'easy' | 'medium' | 'hard';
    };
    context?: string;
  }): Promise<{ recommendations: Recommendation[]; timestamp: string }> {
    return this.request('/ai/recommend', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async generateQuiz(params: {
    userId: string;
    topic: string;
    difficulty: 'easy' | 'medium' | 'hard';
  }): Promise<{ quizId: string; questions: QuizQuestion[] }> {
    return this.request('/ai/quiz', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async getLeaderboard(
    period: 'daily' | 'weekly' | 'all' = 'all'
  ): Promise<{ entries: LeaderboardEntry[] }> {
    return this.request(`/leaderboard?period=${period}`);
  }

  async getUserProfile(userId: string): Promise<UserProfile> {
    return this.request(`/user/${userId}`);
  }

  async generateSmartSchedule(params: {
    userId: string;
    availableSlots: { day: string; start: string; end: string }[];
    goals: { courseId: string; targetHours: number }[];
    deadlineDates?: Record<string, string>;
  }): Promise<{ scheduleId: string; slotsAssigned: ScheduleSlot[] }> {
    return this.request('/schedule/smart', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }

  async submitQuizAnswer(params: {
    userId: string;
    quizId: string;
    questionId: string;
    choiceId: string;
  }): Promise<{ correct: boolean; explanation: string }> {
    return this.request('/quiz/submit', {
      method: 'POST',
      body: JSON.stringify(params),
    });
  }
}

export const apiClient = new ApiClient();
