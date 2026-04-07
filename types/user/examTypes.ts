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