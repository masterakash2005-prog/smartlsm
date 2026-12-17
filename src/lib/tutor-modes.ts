export type TutorModeId =
  | "general"
  | "simple"
  | "socratic"
  | "quiz"
  | "summarize"
  | "flashcards";

export interface TutorMode {
  id: TutorModeId;
  label: string;
  shortLabel: string;
  description: string;
  placeholder: string;
  promptAddition: string;
  suggestedPrompts: string[];
}

export const TUTOR_MODES: TutorMode[] = [
  {
    id: "general",
    label: "Tutor",
    shortLabel: "Tutor",
    description: "Clear explanations with concrete examples.",
    placeholder: "Ask anything about your courses or learning topics...",
    promptAddition:
      "Give clear, accurate, well-structured explanations using markdown headings, bullet points, and code blocks where helpful. End with a brief optional follow-up suggestion when natural.",
    suggestedPrompts: [
      "Explain recursion in simple terms",
      "What is machine learning?",
      "Help me understand React hooks",
      "How does HTTP work?",
    ],
  },
  {
    id: "simple",
    label: "Explain Simply",
    shortLabel: "Simple",
    description: "Plain language and everyday analogies.",
    placeholder: "Paste a tricky concept to break down simply...",
    promptAddition:
      "Explain concepts as if to a smart beginner. Avoid unnecessary jargon (define any essential term in plain English), use one memorable everyday analogy, keep paragraphs short, and finish with a 1-sentence takeaway.",
    suggestedPrompts: [
      "Explain Big O notation with an analogy",
      "What is an API? Explain simply",
      "How do neural networks learn?",
      "Explain DNS like I'm new to tech",
    ],
  },
  {
    id: "socratic",
    label: "Socratic Hint",
    shortLabel: "Hint",
    description: "Guides you with hints instead of spoiling the answer.",
    placeholder: "Describe the problem you're stuck on...",
    promptAddition:
      "Use the Socratic method. Do NOT give away the full final answer immediately. Acknowledge what the student already understands, give one small nudge or hint, and ask 1-2 targeted guiding questions to help them reason out the next step. Only reveal the full solution if the student explicitly asks for it or after multiple attempts.",
    suggestedPrompts: [
      "Help me solve 2x + 5 = 17 step by step",
      "Guide me on reversing a linked list",
      "Why does my React useEffect loop infinitely?",
      "Help me debug a recursive base case",
    ],
  },
  {
    id: "quiz",
    label: "Quiz Me",
    shortLabel: "Quiz",
    description: "Interactive practice questions, one at a time.",
    placeholder: "Tell me a topic to quiz you on (or answer the question)...",
    promptAddition:
      "Act as an interactive quiz coach. Ask ONE multiple-choice (A-D) or short-answer question at a time on the requested topic and wait for the student's response before revealing the answer. When the student answers, briefly grade it (correct/incorrect), explain why in 2-3 lines, and immediately ask the next question at a slightly adjusted difficulty.",
    suggestedPrompts: [
      "Quiz me on JavaScript closures",
      "Quiz me on SQL joins",
      "Quiz me on Python data structures",
      "Quiz me on HTTP status codes",
    ],
  },
  {
    id: "summarize",
    label: "Summarize",
    shortLabel: "Summary",
    description: "Key takeaways and concise study notes.",
    placeholder: "Paste notes or a topic to summarize...",
    promptAddition:
      "Produce concise, scannable study notes in markdown: a 1-2 sentence overview, 3-6 crisp bulleted key takeaways, important terms/definitions if relevant, and a short 'Quick Review' checklist.",
    suggestedPrompts: [
      "Summarize the OSI model layers",
      "Key takeaways of REST vs GraphQL",
      "Summarize how Git branching works",
      "Summarize the water cycle",
    ],
  },
  {
    id: "flashcards",
    label: "Flashcards",
    shortLabel: "Cards",
    description: "Q&A flashcard pairs for fast revision.",
    placeholder: "Enter a topic or paste notes to turn into flashcards...",
    promptAddition:
      "Generate 5-8 concise study flashcards formatted cleanly in markdown as numbered items with **Q:** and **A:** lines. Keep each front side focused on one concept and each answer crisp and memorable.",
    suggestedPrompts: [
      "Flashcards for CSS Flexbox",
      "Flashcards for Git commands",
      "Flashcards for React lifecycle & hooks",
      "Flashcards for probability basics",
    ],
  },
];

export const DEFAULT_TUTOR_MODE: TutorModeId = "general";

const MODE_MAP = new Map<TutorModeId, TutorMode>(
  TUTOR_MODES.map((mode) => [mode.id, mode])
);

export function getTutorMode(id?: string | null): TutorMode {
  if (id && MODE_MAP.has(id as TutorModeId)) {
    return MODE_MAP.get(id as TutorModeId)!;
  }
  return MODE_MAP.get(DEFAULT_TUTOR_MODE)!;
}

export function parseTutorMode(value: unknown): TutorMode {
  return typeof value === "string" ? getTutorMode(value) : getTutorMode(DEFAULT_TUTOR_MODE);
}
