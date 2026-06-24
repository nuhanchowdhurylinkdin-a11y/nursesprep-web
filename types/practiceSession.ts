export interface PracticeSessionCreatePayload {
  mode: "practice" | "exam";
  category_id?: string;
  topic_id?: string;
  exam_id?: string;
  license_type: string;
  difficulty_id?: string;
  question_count?: string;
  randomize?: boolean;
}

export interface PracticeExamSessionCreatePayload {
  mode: "exam";
  exam_id: string;
  license_type: string;
  difficulty_id?: string;
  question_count?: string;
  randomize?: boolean;
}

export interface PracticeSessionOption {
  key: string;
  text: string;
}

export interface PracticeSessionQuestion {
  session_question_id: string;
  question_id: string;
  question_number: number;
  question_prompt: string;
  question_type: string;
  category: {
    id: string;
    name: string;
  } | null;
  topic: {
    id: string;
    name: string;
  } | null;
  difficulty: {
    id: string;
    name: string;
  } | null;
  options: PracticeSessionOption[];
  explanation_main?: string;
  rationales?: {
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
  };
  selected_answers: string[];
  is_correct: boolean | null;
  correct_answers?: string[];
}

export interface PracticeSessionResponseData {
  id: string;
  mode: "practice" | "exam";
  status: string;
  license_type: string;
  started_at: string;
  total_questions: number;
  answered_questions: number;
  correct_count: number;
  incorrect_count: number;
  score_percentage: number;
  questions: PracticeSessionQuestion[];
}

export interface SubmitAnswerPayload {
  selected_answers: string[];
}

export interface SubmitAnswerResponse {
  session_question_id: string;
  is_correct: boolean;
  selected_answers: string[];
  correct_answers?: string[];
}

export interface SubmitSessionResponse {
  id: string;
  mode: "practice" | "exam";
  status: string;
  started_at: string;
  submitted_at: string | null;
  total_questions: number;
  answered_questions: number;
  correct_count: number;
  incorrect_count: number;
  score_percentage: number;
  passed: boolean | null;
  time_limit_minutes: number | null;
  time_taken_seconds: number | null;
  exam: any | null;
  filters: {
    category: {
      id: string;
      name: string;
    } | null;
    topic: {
      id: string;
      name: string;
    } | null;
    difficulty: {
      id: string;
      name: string;
    } | null;
  };
  questions: PracticeSessionQuestion[];
}

export interface ResumeSessionFilters {
  category: {
    id: string;
    name: string;
  } | null;
  topic: {
    id: string;
    name: string;
  } | null;
  difficulty: {
    id: string;
    name: string;
  } | null;
}

export interface ResumeSessionExam {
  id: string;
  title: string;
}

export interface ResumeSessionData {
  session_id: string;
  mode: "exam" | "practice" | string;
  status: string;
  answered_questions: number;
  total_questions: number;
  completion_percentage: number;
  next_session_question_id: string;
  next_question_number: number;
  exam: ResumeSessionExam | null;
  filters: ResumeSessionFilters;
  started_at: string;
  updated_at: string;
}

export interface ResumeSessionResponse {
  has_resume_session: boolean;
  resume_session: ResumeSessionData | null;
}
