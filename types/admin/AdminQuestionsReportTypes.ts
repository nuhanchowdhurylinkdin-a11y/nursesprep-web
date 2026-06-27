export interface QuestionPerformanceStats {
  avg_accuracy: number;
  accuracy_trend: number;
  accuracy_trend_percent: number;
  trend_label: string;
  previous_accuracy: number;

  questions_analyzed: number;
  questions_analyzed_trend_percent: number;
  questions_analyzed_note: string;

  total_responses: number;
  total_responses_trend_percent: number;
  total_responses_note: string;

  flagged_items: number;
  flagged_items_trend_percent: number;
  flagged_note: string;
}

export interface EngagementGraphPoint {
  question_id: string;
  topic: string;
  difficulty: string | null;

  x_accuracy_percent: number;
  y_engagement_students: number;

  accuracy_percent: number;
  engagement_students: number;
  engagement_percentage: number;

  students_answered: number;
  students_correct: number;

  volume_category: "Regular" | "High Volume";
  bubble_size: number;
}

export interface EngagementGraphSummary {
  returned_points: number;
  total_qualified_questions: number;
  min_students_applied: number;
}

export interface EngagementGraphData {
  legend: string[];
  graph_data: EngagementGraphPoint[];
  summary: EngagementGraphSummary;
}

export interface EasiestQuestion {
  question_id: string;
  topic: string;
  accuracy_percent: number;
  answered: number;
}

export interface EasiestQuestionsData {
  title: string;
  easiest_questions: EasiestQuestion[];
}

export interface HardestQuestion {
  question_id: string;
  topic: string;
  accuracy_percent: number;
  answered: number;
}

export interface HardestQuestionsData {
  title: string;
  hardest_questions: HardestQuestion[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  last_page: number;
  has_next_page: boolean;
  has_prev_page: boolean;
}

export interface EasiestQuestionsResponse {
  success: boolean;
  message: string;
  data: EasiestQuestionsData;
  meta: PaginationMeta;
}

export interface HardestQuestionsResponse {
  success: boolean;
  message: string;
  data: HardestQuestionsData;
  meta: PaginationMeta;
}