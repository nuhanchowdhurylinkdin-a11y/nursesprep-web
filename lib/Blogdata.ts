export type BlogCategory = "NCLEX Prep" | "Study Tips" | "Nursing Career" | "Clinical Practice";
export type BlogStatus = "Published" | "Draft" | "Archived";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tags: string[];
  author: string;
  authorRole: string;
  authorAvatar: string;
  coverImage: string;
  coverAlt: string;
  publishedAt: string;
  readTime: string;
  status: BlogStatus;
  views: number;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Mastering Select-All-That-Apply Questions",
    slug: "mastering-sata-questions",
    excerpt: "SATA questions are notoriously difficult. We break down the cognitive strategies and prioritization frameworks needed to approach these...",
    content: `Preparing for the NCLEX requires more than just memorizing facts; it demands a deep understanding of clinical reasoning.\n\n## Understanding the Next Generation NCLEX (NGN)\n\nThe introduction of the Next Generation NCLEX has shifted the focus heavily towards clinical judgment. The NGN uses unfolding case studies to test your ability to recognize cues, analyze data, prioritize hypotheses, generate solutions, take action, and evaluate outcomes.\n\n> "Clinical judgment is not just a skill; it's the foundation of safe and effective nursing practice in a rapidly changing healthcare environment."\n\n## Key Strategies for Application Questions\n\n- **Prioritize using Maslow's Hierarchy:** Always address physiological needs (airway, breathing, circulation) before safety or psychological needs.\n- **Use the Nursing Process:** Assess before you implement. Never intervene without adequate assessment data unless it's a life-threatening emergency.\n- **Identify the 'Expected' vs. 'Unexpected':** Many distractors present symptoms that are expected for the disease process. You are looking for the unexpected complication.\n\n## Time Management and Test Anxiety\n\nBeyond content mastery, managing your time and anxiety during the exam is crucial. Practice with adaptive testing platforms that mimic the NCLEX environment to build stamina and familiarity with the testing interface.`,
    category: "NCLEX Prep",
    tags: ["CARDIAC", "PRACTICE QUESTIONS"],
    author: "Dr. J. Smith",
    authorRole: "Lead Educator",
    authorAvatar: "JS",
    coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    coverAlt: "Nursing students in a clinical lab",
    publishedAt: "Oct 24, 2023",
    readTime: "5 min read",
    status: "Published",
    views: 4821,
  },
  {
    id: "2",
    title: "Pharmacology Retention: The Grouping Method",
    slug: "pharmacology-grouping-method",
    excerpt: "Memorizing hundreds of medications is overwhelming. Discover how grouping drugs by suffix and mechanism of action can cut your...",
    content: `Memorizing hundreds of medications is overwhelming for any nursing student.\n\n## Why Suffixes Matter\n\nDrug suffixes encode the drug class. Once you know that "-olol" means beta-blocker, you immediately know the general mechanism, contraindications, and nursing considerations.\n\n## Building Your Drug Groups\n\nStart with the top 10 most-tested drug classes on the NCLEX and build a reference sheet for each class.`,
    category: "Study Tips",
    tags: ["PHARMACOLOGY", "STUDY METHODS"],
    author: "S. Davis, RN",
    authorRole: "Clinical Instructor",
    authorAvatar: "SD",
    coverImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
    coverAlt: "Study desk with medical books and tablet",
    publishedAt: "Oct 20, 2023",
    readTime: "8 min read",
    status: "Published",
    views: 3102,
  },
  {
    id: "3",
    title: "Navigating Your First Year on the Floor",
    slug: "first-year-on-the-floor",
    excerpt: "The transition from student to working RN is challenging. We discuss strategies for managing stress, building relationships with charge nurses...",
    content: `The transition from student to working RN is one of the most significant professional shifts you will experience.\n\n## Building Your Support Network\n\nYour charge nurse is your greatest ally. Invest early in building a respectful, professional relationship.\n\n## Managing Cognitive Load\n\nNew nurses often feel overwhelmed by the volume of information. Develop a systematic patient rounding routine.`,
    category: "Nursing Career",
    tags: ["CAREER", "NEW GRAD"],
    author: "S. Davis, RN",
    authorRole: "Clinical Instructor",
    authorAvatar: "SD",
    coverImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
    coverAlt: "Two nurses walking in hospital corridor",
    publishedAt: "Oct 15, 2023",
    readTime: "4 min read",
    status: "Published",
    views: 2874,
  },
  {
    id: "4",
    title: "Navigating the NCLEX: Top Strategies for Real-World Scenarios",
    slug: "nclex-real-world-strategies",
    excerpt: "In-depth strategies for application-level NCLEX questions using clinical judgment frameworks and NGN preparation techniques.",
    content: `Preparing for the NCLEX requires more than just memorizing facts; it demands a deep understanding of clinical reasoning and the ability to apply knowledge to complex, real-world patient scenarios. In this comprehensive guide, we will break down the most effective strategies for tackling application-level questions.\n\n## Understanding the Next Generation NCLEX (NGN)\n\nThe introduction of the Next Generation NCLEX has shifted the focus heavily towards clinical judgment. The NGN uses unfolding case studies to test your ability to recognize cues, analyze data, prioritize hypotheses, generate solutions, take action, and evaluate outcomes.\n\n> "Clinical judgment is not just a skill; it's the foundation of safe and effective nursing practice in a rapidly changing healthcare environment."\n\n## Key Strategies for Application Questions\n\n- **Prioritize using Maslow's Hierarchy:** Always address physiological needs (airway, breathing, circulation) before safety or psychological needs.\n- **Use the Nursing Process:** Assess before you implement. Never intervene without adequate assessment data unless it is a life-threatening emergency.\n- **Identify the Expected vs. Unexpected:** Many distractors present symptoms that are expected for the disease process. You are looking for the unexpected complication.\n\n## Time Management and Test Anxiety\n\nBeyond content mastery, managing your time and anxiety during the exam is crucial. Practice with adaptive testing platforms that mimic the NCLEX environment to build stamina and familiarity with the testing interface.`,
    category: "Clinical Practice",
    tags: ["NCLEX", "CLINICAL JUDGMENT"],
    author: "Dr. Sarah Jenkins",
    authorRole: "Lead Educator, RN, MSN",
    authorAvatar: "SJ",
    coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    coverAlt: "Nursing students studying together in medical library",
    publishedAt: "Oct 24, 2023",
    readTime: "8 min read",
    status: "Published",
    views: 6210,
  },
  {
    id: "5",
    title: "Understanding Fluid & Electrolyte Imbalances",
    slug: "fluid-electrolyte-imbalances",
    excerpt: "A comprehensive visual guide to the most commonly tested fluid and electrolyte disorders on the NCLEX, with mnemonics.",
    content: `Fluid and electrolyte imbalances are heavily tested on both the NCLEX-RN and NCLEX-PN. This guide provides a systematic approach to mastering this challenging topic.`,
    category: "NCLEX Prep",
    tags: ["FLUIDS", "ELECTROLYTES"],
    author: "Dr. J. Smith",
    authorRole: "Lead Educator",
    authorAvatar: "JS",
    coverImage: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800&q=80",
    coverAlt: "Medical IV drip setup",
    publishedAt: "Oct 08, 2023",
    readTime: "10 min read",
    status: "Draft",
    views: 0,
  },
];

export const BLOG_CATEGORIES: BlogCategory[] = ["NCLEX Prep", "Study Tips", "Nursing Career", "Clinical Practice"];
export const AUTHORS = ["Dr. Sarah Jenkins", "Dr. J. Smith", "S. Davis, RN", "M. Thompson, NP"];
export const RELATED_ARTICLES = [
  { title: "Pharmacology Review: High-Alert Medications", date: "Oct 18, 2023" },
  { title: "Mastering Maternity and Pediatric Care Questions", date: "Oct 12, 2023" },
  { title: "Building Stamina for the 150-Question Exam", date: "Oct 05, 2023" },
];
export const CATEGORY_COLORS: Record<BlogCategory, string> = {
  "NCLEX Prep": "bg-emerald-500 text-white",
  "Study Tips": "bg-blue-500 text-white",
  "Nursing Career": "bg-orange-400 text-white",
  "Clinical Practice": "bg-teal-500 text-white",
};