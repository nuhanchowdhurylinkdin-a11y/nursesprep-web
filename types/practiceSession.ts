export interface PracticeSessionCreatePayload {
  mode: "practice" | "exam";
  category_id: string;
  topic_id: string;
  exam_id?: string;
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
  };
  topic: {
    id: string;
    name: string;
  };
  difficulty: {
    id: string;
    name: string;
  };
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
    };
    topic: {
      id: string;
      name: string;
    };
    difficulty: {
      id: string;
      name: string;
    };
  };
  questions: PracticeSessionQuestion[];
}
