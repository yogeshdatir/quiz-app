import { createContext, useContext, useState } from 'react';
import { mockQuizzes } from './mockQuizzes';
import type { Quiz, QuizSummary } from '@/types';

interface QuizState {
  quizzes: Quiz[];
  setQuizzes: React.Dispatch<React.SetStateAction<Quiz[]>>;
  quizSummaries: QuizSummary[];
  setQuizSummaries: React.Dispatch<React.SetStateAction<QuizSummary[]>>;
  currentQuizIndex: number;
  setCurrentQuizIndex: React.Dispatch<React.SetStateAction<number>>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const QuizContext = createContext<{
  quizState: QuizState;
  setQuizState: React.Dispatch<React.SetStateAction<QuizState>>;
} | null>(null);

interface Props {
  children: React.ReactNode;
}

export const QuizContextProvider = ({ children }: Props) => {
  const [quizState, setQuizState] = useState<QuizState>({
    quizzes: [...mockQuizzes],
    currentQuizIndex: 0,
    setQuizzes: () => {},
    quizSummaries: [],
    setQuizSummaries: () => {},
    setCurrentQuizIndex: () => {},
  });

  return (
    <QuizContext.Provider value={{ quizState, setQuizState }}>
      {children}
    </QuizContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useQuizContext = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuizContext must be used within a QuizContextProvider');
  }
  return context;
};
