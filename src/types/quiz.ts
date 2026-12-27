export type QuizId = string;
export type QuestionId = string;
export type OptionValue = string;

export type Option = {
  value: OptionValue;
  label: string; // markdown
};

export type Question = {
  id: QuestionId;
  topic: string;
  text: string; // markdown, may include code blocks
  options: Option[];
  correctOptionValue: OptionValue;
  explanation: string;
};

export type Quiz = {
  id: QuizId;
  tech: string;
  title: string;
  minutes: number;
  questions: Question[];
};
