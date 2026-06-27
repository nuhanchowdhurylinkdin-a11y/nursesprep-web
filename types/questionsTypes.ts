export interface License {
  id: string;
  license_name: string;
  created_at: string;
}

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

/* ---------------- QUESTION ---------------- */

export interface Question {
  id: string;
  question_id: string;

  license: License;
  category: Category;
  topic: Topic | null;
  difficulty: Difficulty | null;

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

/* ---------------- PAGINATION ---------------- */

export interface QuestionsMeta {
  total: number;
  page: number;
  last_page: number;
}

export interface QuestionsResponse {
  success: boolean;
  message: string;
  data: Question[];
  meta: QuestionsMeta;
}

/* ---------------- UPLOAD ---------------- */

export interface UploadResponse {
  message: string;
  userId: string;
}

/* ---------------- CATEGORY + TOPIC ---------------- */

export interface CategoriesTopicsData {
  categories: Category[];
  topics: Topic[];
  difficulties: Difficulty[];
  licenses: License[];
}

/* ---------------- UPDATE PAYLOAD ---------------- */

export interface UpdateQuestionPayload {
  id: string;
  body: Partial<{
    licenseId: string;
    categoryId: string;
    topicId: string;
    difficultyId: string;
    question_text: string;
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
    correct_answers: string[];
    status: boolean;
  }>;
}