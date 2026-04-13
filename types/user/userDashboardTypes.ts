// ─── Daily Progress ─────────────────
export interface DailyProgress {
  answered_questions: number;
  target_questions: number;
  remaining_questions: number;
  completion_percentage: number;
  message: string;
}

export interface ActiveSession {
  session_id: string;
  mode: string;
  status: string;
  answered_questions: number;
  total_questions: number;
  completion_percentage: number;
  next_session_question_id: string;
  next_question_number: number;
  started_at: string;
  updated_at: string;
  filters: {
    category: { id: string; name: string };
    topic: { id: string; name: string };
    difficulty: { id: string; name: string };
  };
}

export interface WeeklySeries {
  date: string;
  label: string;
  answered_questions: number;
}

export interface DailyProgressResponse {
  daily_progress: DailyProgress;
  active_session: ActiveSession | null;
  streak: {
    current_days: number;
    message: string;
  };
  weekly_performance: {
    total_answered: number;
    change_percentage: number;
    series: WeeklySeries[];
  };
  daily_goal: {
    current_target: number;
    allowed_options: number[];
  };
}

// ─── Performance Details ───────────
export interface PerformanceOverview {
  overall_accuracy: number;
  overall_accuracy_change: number;
  time_per_question_seconds: number;
  time_per_question_improvement: number;
  study_hours: number;
  study_hours_change: number;
  faced_questions: number;
  correct_answers: number;
}

export interface PerformancePoint {
  key: string;
  label: string;
  faced_questions: number;
  accuracy: number;
}

export interface TopicMastery {
  topic_id: string;
  topic_name: string;
  faced_questions: number;
  correct_answers: number;
  accuracy_rate: number;
  status: string;
  insight: string;
}

export interface PerformanceDetails {
  period: string;
  overview: PerformanceOverview;
  chart: {
    granularity: string;
    points: PerformancePoint[];
  };
  topic_mastery: TopicMastery[];
}

// ─── Topics (paginated) ────────────
export interface TopicItem extends TopicMastery {}

export interface TopicsResponse {
  data: TopicItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    last_page: number;
    has_next_page: boolean;
    has_prev_page: boolean;
  };
}

// ─── Today’s Focus ────────────────
export interface TodaysFocus {
  exam_readiness: {
    percentage: number;
    change_percentage: number;
    based_on_questions: number;
  };
  daily_question_goal: {
    answered_questions: number;
    target_questions: number;
    completion_percentage: number;
    remaining_questions: number;
    message: string;
  };
  weak_categories: {
    category_id: string;
    category_name: string;
    accuracy_rate: number;
    priority: string;
    status_text: string;
    last_active_days: number;
  }[];
  smart_recommendation: {
    title: string;
    description: string;
    question_count: number;
    action: {
      mode: string;
      category_id: string;
      topic_id: string;
      question_count: number;
      randomize: boolean;
    };
  };
}

// ─── Dashboard ────────────────────
export interface UserDashboard {
  welcome: {
    full_name: string;
    license_type: string;
  };
  performance_summary: {
    accuracy: number;
    exams_total: number;
    focus_needed: {
      title: string;
      average_score: number;
    };
  };
  daily_progress: {
    answered_questions: number;
    target_questions: number;
    completion_percentage: number;
  };
}