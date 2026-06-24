/* ---------------- BASIC ENTITIES ---------------- */
export interface Category {
  id: string;
  category_name: string;
  created_at: string;
}

export interface Topic {
  id: string;
  topic_name: string;
  created_at: string;
}

export interface Difficulty {
  id: string;
  level_name: string;
  created_at: string;
}

/* ---------------- QUESTION (SHORT VERSION FOR EXAM) ---------------- */
export interface ExamQuestion {
  id: string;
  question_id: string;

  difficulty: Difficulty;

  question_text: string;
  question_type: string;

  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;

  correct_answers: string[];

  explanation_main: string;

  rationale_a: string;
  rationale_b: string;
  rationale_c: string;
  rationale_d: string;

  status: boolean;

  created_at: string;
  updated_at: string;
}

/* ---------------- EXAM ---------------- */
export interface Exam {
  id: string;
  title: string;
  description: string;
  license_type: string;

  category: Category;
  topic: Topic | null;

  total_questions: number;
  time_limit: number;
  passing_score: number;

  questions: ExamQuestion[];

  created_at: string;
  updated_at: string;
}

/* ---------------- PAGINATION ---------------- */
export interface ExamMeta {
  total: number;
  page: number;
  last_page: number;
  has_next_page: boolean;
  has_prev_page: boolean;
}

export interface ExamsResponse {
  success: boolean;
  message: string;
  data: Exam[];
  meta: ExamMeta;
}

/* ---------------- CREATE EXAM ---------------- */
export interface CreateExamPayload {
  title: string;
  description: string;
  licenseType: string;
  categoryId?: string;
  topicId?: string;
  totalQuestions: number;
  time_limit: number;
  passingScore: number;
  questionIds?: string[];
}

/* ---------------- UPDATE EXAM DETAILS ---------------- */
export interface UpdateExamPayload {
  id: string;
  body: Partial<{
    title: string;
    description: string;
    licenseType: string;
    categoryId: string;
    topicId: string;
    totalQuestions: number;
    time_limit: number;
    passingScore: number;
  }>;
}

/* ---------------- ADD / REMOVE QUESTIONS ---------------- */
export interface ModifyExamQuestionsPayload {
  examId: string;
  questionIds: string[];
}
