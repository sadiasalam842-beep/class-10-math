export interface Slide {
  id: number;
  title: string;
  banglaTitle: string;
  category: "theory" | "model" | "practice" | "summary";
  topic: string;
  latexContent?: string[];
  description?: string;
  questions?: Question[];
}

export interface Question {
  id: number;
  typeText: string;
  problem: string;
  problemBangla: string;
  solutionSteps?: string[];
  finalAnswer: string;
}

export interface RecognizeResult {
  text: string;
  latex?: string;
  confidence?: number;
}
