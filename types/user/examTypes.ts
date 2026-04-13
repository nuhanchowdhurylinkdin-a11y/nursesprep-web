export type ExamType = "Mock" | "Quiz" | "Module" | "Practice";
export type ExamStatus = "Passed" | "Retake";

export interface ExamHistoryItem {
  id: string;
  title: string;
  type: ExamType;
  date: string;
  duration: string;
  questions: number;
  score: number;
  status: ExamStatus;
  icon: string;
  iconBg: string;
}

export interface ExamSummaryData {
  average_score: number;
  total_exams: number;
}

export interface ExamHistoryMeta {
  total: number;
  page: number;
  limit: number;
  last_page: number;
  has_next_page: boolean;
  has_prev_page: boolean;
}

export interface ExamHistoryApiItem {
  id: string;
  title: string;
  mode: string;
  score_percentage: number;
  passed: boolean;
  pass_label: string;
  correct_count: number;
  incorrect_count: number;
  total_questions: number;
  time_taken_seconds: number | null;
  time_spent_label?: string | null;
  submitted_at: string;
  category?: string;
  topic?: string;
  exam_title?: string;
}

export interface ComprehensiveReportTabs {
  all: number;
  correct: number;
  incorrect: number;
}

export interface ComprehensiveReportAnalysisItem {
  rationales: {
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
  };
  index: number;
  session_question_id: string;
  question_id: string;
  status: string;
  is_correct: boolean;
  category_label: string;
  topic_label: string;
  question_text: string;
}

export interface ComprehensiveReportData {
  session_id: string;
  score_percentage: number;
  nclex_status: "PASS" | "FAIL" | string;
  nclex_message: string;
  time_spent_label: string;
  questions_count: number;
  focus_category: string;
  tabs: ComprehensiveReportTabs;
  detailed_analysis: ComprehensiveReportAnalysisItem[];
}

export interface IncorrectQuestion {
  number: number;
  category: string;
  priority: "High Priority" | "Calculation Error" | "Review";
  questionText: string;
  yourChoice: string;
  correctChoice: string;
}

export interface ErrorBreakdown {
  label: string;
  count: number;
  priority: "highest" | "second" | "other";
}

export interface MasteryTopic {
  label: string;
  icon: string;
  mastery: number;
  change: number;
  color: string;
}

export interface ExamTrendsPredictiveScore {
  label: string;
  level: string;
}

export interface ExamTrendsPoint {
  date: string;
  accuracy: number;
  mode: string;
}

export interface ExamTrendsClinicalGrowthInsight {
  strongest_area: string;
  weakest_area: string;
  narrative: string;
}

export interface ExamTrendsMilestone {
  session_id: string;
  mode: string;
  title: string;
  score_percentage: number;
  completed_at: string;
}

export interface ExamTrendsData {
  period: string;
  avg_accuracy: number;
  predictive_score: ExamTrendsPredictiveScore;
  trend_points: ExamTrendsPoint[];
  clinical_growth_insight: ExamTrendsClinicalGrowthInsight;
  milestones: ExamTrendsMilestone[];
}