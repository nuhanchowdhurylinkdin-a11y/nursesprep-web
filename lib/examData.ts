// ─── Types ────────────────────────────────────────────────────────────────────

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

// ─── Demo Data ────────────────────────────────────────────────────────────────

export const DEMO_EXAM_LIST: ExamHistoryItem[] = [
  {
    id: "exam-1",
    title: "Full Mock Exam #14",
    type: "Mock",
    date: "Oct 24, 2023",
    duration: "1h 20m",
    questions: 100,
    score: 85,
    status: "Passed",
    icon: "📋",
    iconBg: "bg-blue-50",
  },
  {
    id: "exam-2",
    title: "NCLEX Pharmacology Quiz",
    type: "Quiz",
    date: "Oct 22, 2023",
    duration: "45m",
    questions: 50,
    score: 92,
    status: "Passed",
    icon: "🧪",
    iconBg: "bg-purple-50",
  },
  {
    id: "exam-3",
    title: "Cardiac Care Module",
    type: "Module",
    date: "Oct 19, 2023",
    duration: "1h 05m",
    questions: 75,
    score: 64,
    status: "Retake",
    icon: "❤️",
    iconBg: "bg-red-50",
  },
  {
    id: "exam-4",
    title: "Pediatric Nursing Quiz",
    type: "Quiz",
    date: "Oct 15, 2023",
    duration: "30m",
    questions: 40,
    score: 88,
    status: "Passed",
    icon: "🩺",
    iconBg: "bg-emerald-50",
  },
  {
    id: "exam-5",
    title: "Full Mock Exam #13",
    type: "Mock",
    date: "Oct 10, 2023",
    duration: "1h 45m",
    questions: 100,
    score: 76,
    status: "Passed",
    icon: "📋",
    iconBg: "bg-blue-50",
  },
];

export const DEMO_ERROR_BREAKDOWN: ErrorBreakdown[] = [
  { label: "Pharmacology", count: 4, priority: "highest" },
  { label: "Cardiac", count: 3, priority: "second" },
  { label: "Adult Health", count: 5, priority: "other" },
];

export const DEMO_INCORRECT_QUESTIONS: IncorrectQuestion[] = [
  {
    number: 12,
    category: "Adult Health",
    priority: "High Priority",
    questionText:
      "A 68-year-old patient with a history of chronic heart failure presents to the emergency department with severe orthopnea, a cough productive of frothy pink-tinged sputum...",
    yourChoice: "Administer prescribed furosemide 40mg IV stat",
    correctChoice: "Place the patient in High-Fowler's position...",
  },
  {
    number: 18,
    category: "Pharmacology",
    priority: "Calculation Error",
    questionText:
      "The nurse is preparing to administer heparin at 12 units/kg/hr to a patient weighing 187 lbs. The available heparin concentration is 25,000 units in 250 mL...",
    yourChoice: "10.2 mL/hr",
    correctChoice: "10.2 mL/hr (Wait, calculation was 10.2, user put 11.2)",
  },
  {
    number: 24,
    category: "Psychiatry",
    priority: "High Priority",
    questionText:
      "A patient with obsessive-compulsive disorder (OCD) spent 45 minutes hand-washing before breakfast. Which action should the nurse take first to manage this behavior?",
    yourChoice: "Interrupt the ritual and redirect to the dining hall",
    correctChoice: "Gradually decrease the time allowed for rituals",
  },
];

export const DEMO_MASTERY_TOPICS: MasteryTopic[] = [
  { label: "Cardiovascular", icon: "❤️", mastery: 82, change: 18, color: "#22c55e" },
  { label: "Respiratory", icon: "💨", mastery: 75, change: 12, color: "#2563eb" },
  { label: "Pharmacology", icon: "💊", mastery: 64, change: -2, color: "#f59e0b" },
];

// Accuracy trend data points (Oct 1 → Oct 30)
export const ACCURACY_TREND = [
  { label: "OCT 01", value: 32 },
  { label: "", value: 38 },
  { label: "", value: 45 },
  { label: "", value: 52 },
  { label: "", value: 55 },
  { label: "", value: 50 },
  { label: "", value: 48 },
  { label: "", value: 53 },
  { label: "", value: 58 },
  { label: "OCT 10", value: 60 },
  { label: "", value: 57 },
  { label: "", value: 54 },
  { label: "", value: 52 },
  { label: "", value: 56 },
  { label: "", value: 60 },
  { label: "", value: 65 },
  { label: "", value: 68 },
  { label: "", value: 70 },
  { label: "", value: 72 },
  { label: "OCT 20", value: 75 }, // exam date
  { label: "", value: 78 },
  { label: "", value: 76 },
  { label: "", value: 79 },
  { label: "", value: 82 },
  { label: "", value: 80 },
  { label: "", value: 78 },
  { label: "", value: 75 },
  { label: "", value: 77 },
  { label: "", value: 76 },
  { label: "OCT 30", value: 75 },
];

// API response shape (from the provided JSON)
export const DEMO_API_RESPONSE = {
  success: true,
  message: "Request successful",
  data: [
    {
      id: "5ceb9eee-73ba-4725-ab1a-1e3f147d08cb",
      title: "Nurse Prep Pro Exam demo 1",
      description: "Some description of the questions",
      license_type: "RN",
      category: {
        id: "c3fb3846-b248-4916-bfcb-ccdf3a04ef55",
        category_name: "Health Promotion and Maintenance",
        created_at: "2026-03-29T15:38:50.207Z",
      },
      topic: {
        id: "b330b366-c634-4f95-9252-834a7da62b22",
        topic_name: "Nutrition",
        created_at: "2026-03-29T15:38:50.221Z",
      },
      total_questions: 3,
      time_limit: 5,
      passing_score: 70,
      questions: [
        {
          id: "b03dec73-cbdf-40f7-97a0-5560bba6afe5",
          question_id: "Q-0003007",
          difficulty: { id: "4af6ac11-5e86-43c9-a91d-32604ad6382e", level_name: "Advanced", created_at: "2026-03-29T15:38:50.252Z" },
          question_text: "A nurse is assessing a client scenario #6. Which finding requires the most appropriate nursing response?",
          question_type: "multiple_choice",
          option_a: "Notify the provider and reassess the client",
          option_b: "Document the finding and continue monitoring",
          option_c: "Implement the prescribed nursing intervention",
          option_d: "Reassess vital signs in 30 minutes",
          correct_answers: ["C"],
          explanation_main: "The correct intervention is the appropriate nursing action based on the client assessment.",
          rationale_a: "Provider notification may be appropriate but is not always the first action.",
          rationale_b: "Documentation alone does not address the client need.",
          rationale_c: "Implementing the intervention directly addresses the clinical finding.",
          rationale_d: "Reassessment alone delays necessary intervention.",
          status: true,
          created_at: "2026-03-29T15:40:04.873Z",
          updated_at: "2026-03-29T15:40:04.873Z",
        },
        {
          id: "70185f2b-1c08-43ed-b148-8b3d829d5700",
          question_id: "Q-0003033",
          difficulty: { id: "4af6ac11-5e86-43c9-a91d-32604ad6382e", level_name: "Advanced", created_at: "2026-03-29T15:38:50.252Z" },
          question_text: "A nurse is assessing a client scenario #32. Which finding requires the most appropriate nursing response?",
          question_type: "multiple_choice",
          option_a: "Notify the provider and reassess the client",
          option_b: "Document the finding and continue monitoring",
          option_c: "Implement the prescribed nursing intervention",
          option_d: "Reassess vital signs in 30 minutes",
          correct_answers: ["C"],
          explanation_main: "The correct intervention is the appropriate nursing action based on the client assessment.",
          rationale_a: "Provider notification may be appropriate but is not always the first action.",
          rationale_b: "Documentation alone does not address the client need.",
          rationale_c: "Implementing the intervention directly addresses the clinical finding.",
          rationale_d: "Reassessment alone delays necessary intervention.",
          status: true,
          created_at: "2026-03-29T15:40:04.873Z",
          updated_at: "2026-03-29T15:40:04.873Z",
        },
        {
          id: "1a56e7d6-9923-4b51-87ca-b31896f094f9",
          question_id: "Q-0003049",
          difficulty: { id: "4af6ac11-5e86-43c9-a91d-32604ad6382e", level_name: "Advanced", created_at: "2026-03-29T15:38:50.252Z" },
          question_text: "A nurse is assessing a client scenario #48. Which finding requires the most appropriate nursing response?",
          question_type: "multiple_choice",
          option_a: "Notify the provider and reassess the client",
          option_b: "Document the finding and continue monitoring",
          option_c: "Implement the prescribed nursing intervention",
          option_d: "Reassess vital signs in 30 minutes",
          correct_answers: ["C"],
          explanation_main: "The correct intervention is the appropriate nursing action based on the client assessment.",
          rationale_a: "Provider notification may be appropriate but is not always the first action.",
          rationale_b: "Documentation alone does not address the client need.",
          rationale_c: "Implementing the intervention directly addresses the clinical finding.",
          rationale_d: "Reassessment alone delays necessary intervention.",
          status: true,
          created_at: "2026-03-29T15:40:04.873Z",
          updated_at: "2026-03-29T15:40:04.873Z",
        },
      ],
      created_at: "2026-04-01T05:45:19.360Z",
      updated_at: "2026-04-01T05:45:19.360Z",
    },
  ],
  meta: { total: 1, page: 1, last_page: 1, has_next_page: false, has_prev_page: false },
};