export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";
export type LicenseType = "RN" | "LPN";
export type QuestionStatus = "active" | "disabled";

export interface Question {
  id: string;
  questionId: string;
  license: LicenseType;
  category: string;
  topic: string;
  difficulty: DifficultyLevel;
  accuracyPct: number;
  status: QuestionStatus;
  scenarioText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
  rationale: string;
  testTakingStrategy: string;
}

export const QUESTIONS: Question[] = [
  {
    id: "1",
    questionId: "Q-8821",
    license: "RN",
    category: "Physiological Integrity",
    topic: "Cardiology",
    difficulty: "Intermediate",
    accuracyPct: 72,
    status: "active",
    scenarioText:
      "A nurse is caring for a client who has just returned from cardiac catheterization. Which of the following actions should the nurse take first?",
    optionA: "Monitor the insertion site for bleeding.",
    optionB: "Administer prescribed pain medication.",
    optionC: "Encourage oral fluid intake.",
    optionD: "Obtain a 12-lead ECG.",
    correctAnswer: "A",
    rationale:
      "Monitoring the insertion site for bleeding is the priority action following cardiac catheterization. Hemorrhage is the most common complication and requires immediate assessment to prevent hypovolemic shock.",
    testTakingStrategy:
      "Use the ABC (Airway, Bleeding, Circulation) priority framework. Bleeding at the femoral or radial insertion site is an immediate life-threatening complication.",
  },
  {
    id: "2",
    questionId: "Q-8822",
    license: "LPN",
    category: "Physiological Integrity",
    topic: "Pharmacology",
    difficulty: "Beginner",
    accuracyPct: 88,
    status: "active",
    scenarioText:
      "A nurse is preparing to administer heparin 5,000 units subcutaneously to a client. The nurse should identify that which of the following is the correct technique for administering this medication?",
    optionA: "Aspirate for blood return before injecting.",
    optionB: "Massage the site gently after the injection.",
    optionC: "Administer the medication into the abdomen.",
    optionD: "Use a 22-gauge needle for the injection.",
    correctAnswer: "C",
    rationale:
      "The abdomen is the preferred site for subcutaneous heparin injections. Heparin should be administered into the fatty tissue of the abdomen, at least 2 inches away from the umbilicus.\n\nKey points:\n- Do not aspirate (risk of hematoma).\n- Avoid massaging (risk of bruising).\n- Use a 25-27 gauge needle.",
    testTakingStrategy:
      "Look for anatomical landmarks. Remember that 'abdomen' is the standard for subcutaneous anticoagulants in clinical guidelines.",
  },
  {
    id: "3",
    questionId: "Q-8823",
    license: "RN",
    category: "Health Promotion",
    topic: "Pediatrics",
    difficulty: "Advanced",
    accuracyPct: 42,
    status: "disabled",
    scenarioText:
      "A nurse is assessing a 4-year-old child during a well-child visit. Which developmental milestone should the nurse expect the child to have achieved?",
    optionA: "Ties shoelaces independently.",
    optionB: "Rides a bicycle without training wheels.",
    optionC: "Draws a person with at least four body parts.",
    optionD: "Reads simple sentences.",
    correctAnswer: "C",
    rationale:
      "By age 4, children should be able to draw a person with at least 4 body parts. This is a key fine motor and cognitive developmental milestone assessed during well-child visits.",
    testTakingStrategy:
      "Focus on age-appropriate milestones. Remember Erikson's Initiative vs. Guilt stage for preschoolers, and apply Piaget's preoperational stage characteristics.",
  },
  {
    id: "4",
    questionId: "Q-8824",
    license: "RN",
    category: "Safety & Infection Control",
    topic: "Neurology",
    difficulty: "Intermediate",
    accuracyPct: 65,
    status: "active",
    scenarioText:
      "A nurse is caring for a client who has increased intracranial pressure (ICP). Which of the following nursing interventions should the nurse implement?",
    optionA: "Place the client in a supine flat position.",
    optionB: "Elevate the head of the bed to 30–45 degrees.",
    optionC: "Administer hypotonic IV fluids.",
    optionD: "Encourage coughing and deep breathing exercises.",
    correctAnswer: "B",
    rationale:
      "Elevating the head of the bed to 30–45 degrees promotes venous drainage from the brain and helps reduce ICP. This is a standard nursing intervention for neurological clients.",
    testTakingStrategy:
      "Remember that positioning is always a first-line nursing intervention. Flat positioning increases venous pooling in the cranium, worsening ICP.",
  },
];

export const CATEGORIES = [
  "All Categories",
  "Physiological Integrity",
  "Health Promotion",
  "Safety & Infection Control",
  "Psychosocial Integrity",
];

export const DIFFICULTIES: string[] = [
  "All Difficulties",
  "Beginner",
  "Intermediate",
  "Advanced",
];

export const LICENSES = ["All Licenses", "RN", "LPN"];
export const STATUSES = ["Active", "Disabled", "All"];

export const TOPICS_BY_CATEGORY: Record<string, string[]> = {
  "Physiological Integrity": ["Cardiology", "Pharmacology", "Neurology", "Respiratory"],
  "Health Promotion": ["Pediatrics", "Nutrition", "Prenatal Care"],
  "Safety & Infection Control": ["Neurology", "Isolation Precautions", "Fall Prevention"],
  "Psychosocial Integrity": ["Mental Health", "Therapeutic Communication"],
};

export const ALL_TOPICS = [
  "Cardiology", "Pharmacology", "Neurology", "Respiratory",
  "Pediatrics", "Nutrition", "Dosage Calculation", "Infection Control",
];

// Edit page metadata options
export const LICENSE_OPTIONS = ["RN - Registered Nurse", "LPN - Licensed Practical Nurse"];
export const CATEGORY_OPTIONS = [
  "Physiological Integrity", "Health Promotion", "Safety & Infection Control", "Psychosocial Integrity",
];
export const TOPIC_OPTIONS = [
  "Cardiology", "Pharmacology", "Dosage Calculation", "Neurology", "Pediatrics", "Nutrition",
];
export const DIFFICULTY_OPTIONS: DifficultyLevel[] = ["Beginner", "Intermediate", "Advanced"];