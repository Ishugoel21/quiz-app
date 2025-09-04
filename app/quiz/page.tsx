"use client"

import { useState, useEffect, useCallback } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { fetchQuizQuestions } from "@/lib/quiz-api"
import type { QuizState } from "@/types/quiz"

export default function QuizPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const difficulty = searchParams.get("difficulty") as "easy" | "medium" | "hard" | null
  const timerEnabled = searchParams.get("timer") === "true"

  const [quizState, setQuizState] = useState<QuizState>({
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    score: 0,
    isCompleted: false,
  })

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [timeRemaining, setTimeRemaining] = useState<number>(30)
  const [isTimerActive, setIsTimerActive] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (!timerEnabled || !isTimerActive || timeRemaining <= 0) return

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          // Auto-submit when timer runs out
          handleNext()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [timerEnabled, isTimerActive, timeRemaining])

  useEffect(() => {
    if (timerEnabled) {
      setTimeRemaining(30)
      setIsTimerActive(true)
    }
  }, [quizState.currentQuestionIndex, timerEnabled])

  // Load questions on component mount
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const questions = await fetchQuizQuestions(10, difficulty || undefined)

        setQuizState((prev) => ({
          ...prev,
          questions,
          answers: new Array(questions.length).fill(null),
        }))
      } catch (err) {
        setError("Failed to load quiz questions. Please try again.")
        console.error("Error loading questions:", err)
      } finally {
        setIsLoading(false)
      }
    }

    loadQuestions()
  }, [difficulty])

  // Set selected answer based on current question's saved answer
  useEffect(() => {
    const currentAnswer = quizState.answers[quizState.currentQuestionIndex]
    setSelectedAnswer(currentAnswer)
    setIsAnimating(true)
    const timer = setTimeout(() => setIsAnimating(false), 300)
    return () => clearTimeout(timer)
  }, [quizState.currentQuestionIndex, quizState.answers])

  const currentQuestion = quizState.questions[quizState.currentQuestionIndex]
  const isLastQuestion = quizState.currentQuestionIndex === quizState.questions.length - 1
  const progressPercentage = ((quizState.currentQuestionIndex + 1) / quizState.questions.length) * 100

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    if (timerEnabled) {
      setIsTimerActive(false)
    }
  }

  const handleNext = useCallback(() => {
    const finalAnswer = selectedAnswer

    // Save the answer
    const newAnswers = [...quizState.answers]
    newAnswers[quizState.currentQuestionIndex] = finalAnswer

    if (isLastQuestion) {
      // Calculate final score
      let score = 0
      quizState.questions.forEach((question, index) => {
        if (newAnswers[index] === question.correctAnswer) {
          score++
        }
      })

      const completionTime = Date.now()
      const quizDuration = timerEnabled ? quizState.questions.length * 30 - timeRemaining : null

      // Complete the quiz
      setQuizState((prev) => ({
        ...prev,
        answers: newAnswers,
        score,
        isCompleted: true,
      }))

      // Navigate to results with quiz data
      const resultsData = {
        score,
        total: quizState.questions.length,
        answers: newAnswers,
        questions: quizState.questions,
        difficulty: difficulty || "medium",
        completionTime,
        duration: quizDuration,
        timerUsed: timerEnabled,
      }

      localStorage.setItem("quizResults", JSON.stringify(resultsData))

      saveHighScore(score, quizState.questions.length, difficulty || "medium")

      router.push("/results")
    } else {
      // Move to next question
      setQuizState((prev) => ({
        ...prev,
        answers: newAnswers,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
      }))
    }
  }, [selectedAnswer, quizState, isLastQuestion, router, difficulty, timeRemaining, timerEnabled])

  const saveHighScore = (score: number, total: number, difficulty: string) => {
    const percentage = (score / total) * 100
    const highScores = JSON.parse(localStorage.getItem("quizHighScores") || "[]")

    const newScore = {
      score,
      total,
      percentage,
      difficulty,
      date: new Date().toISOString(),
      timerUsed: timerEnabled,
    }

    highScores.push(newScore)
    highScores.sort((a: any, b: any) => b.percentage - a.percentage)

    // Keep only top 10 scores
    const topScores = highScores.slice(0, 10)
    localStorage.setItem("quizHighScores", JSON.stringify(topScores))
  }

  const handlePrevious = () => {
    if (quizState.currentQuestionIndex > 0) {
      setQuizState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex - 1,
      }))
    }
  }

  const handleQuit = () => {
    router.push("/")
  }

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key >= "1" && event.key <= "4") {
        const answerIndex = Number.parseInt(event.key) - 1
        if (answerIndex < currentQuestion?.options.length) {
          handleAnswerSelect(answerIndex)
        }
      } else if (event.key === "Enter" && selectedAnswer !== null) {
        handleNext()
      } else if (event.key === "ArrowLeft" && quizState.currentQuestionIndex > 0) {
        handlePrevious()
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [selectedAnswer, currentQuestion, quizState.currentQuestionIndex, handleNext])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="animate-spin text-2xl">⏳</div>
          <p className="text-muted-foreground">Loading your quiz...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md mx-auto w-full">
          <CardContent className="pt-6 text-center space-y-4">
            <p className="text-destructive">{error}</p>
            <Button onClick={() => router.push("/")} variant="outline">
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md mx-auto w-full">
          <CardContent className="pt-6 text-center space-y-4">
            <p className="text-muted-foreground">No questions available.</p>
            <Button onClick={() => router.push("/")} variant="outline">
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with progress */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between px-4">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button variant="ghost" size="sm" onClick={handleQuit} className="gap-1">
              ← Quit
            </Button>
            <div className="text-sm text-muted-foreground">
              <span className="hidden sm:inline">Question </span>
              {quizState.currentQuestionIndex + 1} of {quizState.questions.length}
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            {timerEnabled && (
              <div
                className={`flex items-center space-x-1 text-sm ${
                  timeRemaining <= 10 ? "text-destructive animate-pulse" : "text-muted-foreground"
                }`}
              >
                <span>⏰</span>
                <span className="font-mono">{timeRemaining}s</span>
              </div>
            )}
            {currentQuestion.difficulty && (
              <Badge variant="secondary" className="capitalize text-xs">
                {currentQuestion.difficulty}
              </Badge>
            )}
            {currentQuestion.category && (
              <Badge variant="outline" className="text-xs hidden sm:inline-flex">
                {currentQuestion.category}
              </Badge>
            )}
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full bg-muted">
        <Progress value={progressPercentage} className="h-2 rounded-none" />
      </div>

      {/* Main Quiz Content */}
      <main className="container mx-auto px-4 py-6 sm:py-8">
        <div className="max-w-2xl mx-auto">
          <div
            className={`transition-all duration-300 ${isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}
          >
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl text-balance leading-relaxed">
                  {currentQuestion.question}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? "default" : "outline"}
                    className="w-full justify-start text-left h-auto p-3 sm:p-4 text-wrap transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
                    onClick={() => handleAnswerSelect(index)}
                    aria-label={`Option ${index + 1}: ${option}`}
                    aria-pressed={selectedAnswer === index}
                  >
                    <div className="flex items-start space-x-3 w-full">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-current flex items-center justify-center mt-0.5">
                        {selectedAnswer === index && <span className="text-xs">✓</span>}
                      </div>
                      <span className="text-pretty flex-1 text-sm sm:text-base">{option}</span>
                      <Badge variant="outline" className="text-xs opacity-50 flex-shrink-0">
                        {index + 1}
                      </Badge>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={quizState.currentQuestionIndex === 0}
              className="gap-2 bg-transparent w-full sm:w-auto order-2 sm:order-1"
              aria-label="Go to previous question"
            >
              ← Previous
            </Button>

            <div className="text-center space-y-1 order-1 sm:order-2">
              <div className="text-sm text-muted-foreground">
                {selectedAnswer !== null
                  ? "Answer selected"
                  : timerEnabled && timeRemaining <= 0
                    ? "Time's up!"
                    : "Select an answer to continue"}
              </div>
              <div className="text-xs text-muted-foreground opacity-75 hidden sm:block">
                Use keys 1-4 to select, Enter to continue
              </div>
            </div>

            <Button
              onClick={handleNext}
              disabled={selectedAnswer === null && timeRemaining > 0}
              className="gap-2 w-full sm:w-auto order-3"
              aria-label={isLastQuestion ? "Finish quiz" : "Go to next question"}
            >
              {isLastQuestion ? "Finish Quiz" : "Next →"}
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
