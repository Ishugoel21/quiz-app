"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { Question, QuizResult } from "@/types/quiz"

interface QuizResultsData {
  score: number
  total: number
  answers: (number | null)[]
  questions: Question[]
}

export default function ResultsPage() {
  const router = useRouter()
  const [resultsData, setResultsData] = useState<QuizResultsData | null>(null)
  const [quizResults, setQuizResults] = useState<QuizResult[]>([])

  useEffect(() => {
    // Load results from localStorage
    const savedResults = localStorage.getItem("quizResults")
    if (savedResults) {
      try {
        const data: QuizResultsData = JSON.parse(savedResults)
        setResultsData(data)

        // Process results for detailed view
        const processedResults: QuizResult[] = data.questions.map((question, index) => {
          const userAnswerIndex = data.answers[index]
          const userAnswer = userAnswerIndex !== null ? question.options[userAnswerIndex] : null
          const correctAnswer = question.options[question.correctAnswer]
          const isCorrect = userAnswerIndex === question.correctAnswer

          return {
            question: question.question,
            userAnswer,
            correctAnswer,
            isCorrect,
          }
        })

        setQuizResults(processedResults)
      } catch (error) {
        console.error("Error parsing quiz results:", error)
        router.push("/")
      }
    } else {
      // No results found, redirect to home
      router.push("/")
    }
  }, [router])

  const handleRestartQuiz = () => {
    localStorage.removeItem("quizResults")
    router.push("/")
  }

  const handleGoHome = () => {
    localStorage.removeItem("quizResults")
    router.push("/")
  }

  if (!resultsData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="animate-pulse text-2xl">🧠</div>
          <p className="text-muted-foreground">Loading your results...</p>
        </div>
      </div>
    )
  }

  const scorePercentage = (resultsData.score / resultsData.total) * 100
  const correctAnswers = resultsData.score
  const incorrectAnswers = resultsData.total - resultsData.score

  // Determine performance level
  const getPerformanceLevel = (percentage: number) => {
    if (percentage >= 90) return { level: "Excellent", color: "text-green-600", bgColor: "bg-green-100" }
    if (percentage >= 80) return { level: "Great", color: "text-blue-600", bgColor: "bg-blue-100" }
    if (percentage >= 70) return { level: "Good", color: "text-yellow-600", bgColor: "bg-yellow-100" }
    if (percentage >= 60) return { level: "Fair", color: "text-orange-600", bgColor: "bg-orange-100" }
    return { level: "Needs Improvement", color: "text-red-600", bgColor: "bg-red-100" }
  }

  const performance = getPerformanceLevel(scorePercentage)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-6 text-primary">🧠</div>
            <span className="font-bold text-xl">QuizMaster</span>
          </div>
          <Button variant="ghost" size="sm" onClick={handleGoHome}>
            🏠 Home
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 sm:py-8">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          {/* Score Summary */}
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <div className="text-4xl sm:text-6xl">🏆</div>
              <h1 className="text-3xl sm:text-4xl font-bold text-balance">Quiz Complete!</h1>
              <p className="text-lg sm:text-xl text-muted-foreground">Here's how you performed</p>
            </div>

            {/* Score Card */}
            <Card className="max-w-md mx-auto">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl sm:text-3xl font-bold">
                  {resultsData.score}/{resultsData.total}
                </CardTitle>
                <div className="space-y-2">
                  <Progress value={scorePercentage} className="h-3" />
                  <p className="text-lg font-semibold">{scorePercentage.toFixed(0)}% Correct</p>
                </div>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <Badge
                  variant="secondary"
                  className={`${performance.bgColor} ${performance.color} border-0 text-sm px-3 py-1`}
                >
                  {performance.level}
                </Badge>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-green-600">
                      <span>✅</span>
                      <span className="font-semibold">{correctAnswers}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Correct</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-red-600">
                      <span>❌</span>
                      <span className="font-semibold">{incorrectAnswers}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Incorrect</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={handleRestartQuiz} size="lg" className="gap-2">
                🔄 Take Another Quiz
              </Button>
              <Button onClick={handleGoHome} variant="outline" size="lg" className="gap-2 bg-transparent">
                🏠 Back to Home
              </Button>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🎯</span>
              <h2 className="text-xl sm:text-2xl font-bold">Detailed Results</h2>
            </div>

            <div className="grid gap-4">
              {quizResults.map((result, index) => (
                <Card
                  key={index}
                  className={`border-l-4 ${result.isCorrect ? "border-l-green-500" : "border-l-red-500"}`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <CardTitle className="text-sm sm:text-base font-medium text-balance leading-relaxed flex-1">
                        {index + 1}. {result.question}
                      </CardTitle>
                      <div className="flex-shrink-0">
                        {result.isCorrect ? (
                          <span className="text-green-600">✅</span>
                        ) : (
                          <span className="text-red-600">❌</span>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    <div className="grid gap-2">
                      <div className="flex items-start space-x-2">
                        <span className="text-sm font-medium text-muted-foreground min-w-[80px] flex-shrink-0">
                          Your answer:
                        </span>
                        <span
                          className={`text-sm ${result.isCorrect ? "text-green-700" : "text-red-700"} text-pretty flex-1`}
                        >
                          {result.userAnswer || "No answer selected"}
                        </span>
                      </div>
                      {!result.isCorrect && (
                        <div className="flex items-start space-x-2">
                          <span className="text-sm font-medium text-muted-foreground min-w-[80px] flex-shrink-0">
                            Correct answer:
                          </span>
                          <span className="text-sm text-green-700 text-pretty flex-1">{result.correctAnswer}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Performance Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <span>📈</span>
                <span>Performance Insights</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-primary">{scorePercentage.toFixed(0)}%</div>
                  <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-primary">{correctAnswers}</div>
                  <div className="text-sm text-muted-foreground">Questions Correct</div>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-primary">{resultsData.total}</div>
                  <div className="text-sm text-muted-foreground">Total Questions</div>
                </div>
              </div>

              <div className="text-center pt-4 border-t">
                <p className="text-muted-foreground text-sm sm:text-base">
                  {scorePercentage >= 80
                    ? "Excellent work! You have a strong understanding of the material."
                    : scorePercentage >= 60
                      ? "Good effort! Consider reviewing the topics you missed."
                      : "Keep practicing! Review the material and try again to improve your score."}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
