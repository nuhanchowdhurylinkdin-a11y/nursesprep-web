// ─── Types ────────────────────────────────────────────────────────────────────
export type ExamStatus = "Published" | "Draft" | "Archived";
export type LicenseType = "RN" | "LPN";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface MockExam {
  id: string;
  examCode: string;
  title: string;
  license: LicenseType;
  questions: number;
  timeLimit: number; // minutes
  createdDate: string;
  status: ExamStatus;
  usage: string | null;
}

export interface AvailableQuestion {
  id: string;
  code: string;
  difficulty: Difficulty;
  usageLabel: string;
  usageCount: number;
  text: string;
  category: string;
  topic: string;
}

// ─── Mock Exams List ──────────────────────────────────────────────────────────

export const MOCK_EXAMS: MockExam[] = [
  {
    id: "1",
    examCode: "EXM-2023-001",
    title: "NCLEX-RN Full Mock #1",
    license: "RN",
    questions: 75,
    timeLimit: 120,
    createdDate: "Oct 12, 2023",
    status: "Published",
    usage: "1,240",
  },
  {
    id: "2",
    examCode: "EXM-2023-014",
    title: "Pharmacology Specialist Mock",
    license: "LPN",
    questions: 50,
    timeLimit: 60,
    createdDate: "Nov 05, 2023",
    status: "Draft",
    usage: null,
  },
  {
    id: "3",
    examCode: "EXM-2022-088",
    title: "Geriatrics & Care Assessment",
    license: "RN",
    questions: 100,
    timeLimit: 150,
    createdDate: "Jan 20, 2022",
    status: "Archived",
    usage: "4,812",
  },
  {
    id: "4",
    examCode: "EXM-2023-042",
    title: "Emergency Nursing Basics",
    license: "RN",
    questions: 60,
    timeLimit: 90,
    createdDate: "Dec 01, 2023",
    status: "Published",
    usage: "156",
  },
];

// ─── Available Questions Pool (Image 3) ───────────────────────────────────────

export const AVAILABLE_QUESTIONS: AvailableQuestion[] = [
  {
    id: "q1",
    code: "PH-4029",
    difficulty: "Beginner",
    usageLabel: "Used in 3 Exams",
    usageCount: 3,
    text: "A nurse is preparing to administer digoxin to a client with heart failure. Which of the following laboratory results should the nurse review before administration?",
    category: "Pharmacology",
    topic: "Dosage Calculation",
  },
  {
    id: "q2",
    code: "MS-8821",
    difficulty: "Intermediate",
    usageLabel: "Never Used",
    usageCount: 0,
    text: "During the shift assessment, a patient with a chest tube presents with sudden shortness of breath and absent breath sounds on the affected side. What is the priority intervention?",
    category: "Medical-Surgical",
    topic: "Adverse Effects",
  },
  {
    id: "q3",
    code: "PH-1052",
    difficulty: "Advanced",
    usageLabel: "Used in 1 Exam",
    usageCount: 1,
    text: "Calculate the drip rate for an IV infusion of 1000 mL Normal Saline over 8 hours using a drop factor of 15 gtt/mL. Round to the nearest whole number.",
    category: "Pharmacology",
    topic: "Dosage Calculation",
  },
  {
    id: "q4",
    code: "MH-3390",
    difficulty: "Intermediate",
    usageLabel: "Used in 12 Exams",
    usageCount: 12,
    text: "Which response by the nurse would be most therapeutic for a client experiencing a manic episode who is being intrusive with other clients?",
    category: "Mental Health",
    topic: "Pharmacokinetics",
  },
  {
    id: "q5",
    code: "PD-2210",
    difficulty: "Beginner",
    usageLabel: "Used in 5 Exams",
    usageCount: 5,
    text: "A 6-month-old infant is brought to the clinic for a well-child checkup. Which of the following developmental milestones should the nurse expect?",
    category: "Pediatrics",
    topic: "Medication Safety",
  },
  {
    id: "q6",
    code: "MS-3301",
    difficulty: "Advanced",
    usageLabel: "Used in 2 Exams",
    usageCount: 2,
    text: "A postoperative client develops sudden onset chest pain, dyspnea, and tachycardia 48 hours after surgery. What is the nurse's priority action?",
    category: "Medical-Surgical",
    topic: "Adverse Effects",
  },
  {
    id: "q7",
    code: "PH-7714",
    difficulty: "Intermediate",
    usageLabel: "Never Used",
    usageCount: 0,
    text: "A client is prescribed warfarin therapy. Which laboratory value should the nurse monitor to evaluate the therapeutic effectiveness of this medication?",
    category: "Pharmacology",
    topic: "Pharmacokinetics",
  },
  {
    id: "q8",
    code: "MH-5502",
    difficulty: "Beginner",
    usageLabel: "Used in 8 Exams",
    usageCount: 8,
    text: "Which therapeutic communication technique should the nurse use when a client states 'I feel like no one cares about me'?",
    category: "Mental Health",
    topic: "Medication Safety",
  },
];

export const CATEGORIES = ["Pharmacology", "Pediatrics", "Medical-Surgical", "Mental Health"];
export const TOPICS = ["Dosage Calculation", "Adverse Effects", "Pharmacokinetics", "Medication Safety"];
export const DIFFICULTIES: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];
export const LICENSE_TYPES = ["RN - Registered Nurse", "LPN - Licensed Practical Nurse"];