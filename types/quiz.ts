export interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  difficulty?: "easy" | "medium" | "hard"
  category?: string
}

export interface QuizState {
  questions: Question[]
  currentQuestionIndex: number
  answers: (number | null)[]
  score: number
  isCompleted: boolean
  timeRemaining?: number
}

export interface QuizResult {
  question: string
  userAnswer: string | null
  correctAnswer: string
  isCorrect: boolean
}
