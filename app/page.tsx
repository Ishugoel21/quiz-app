"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export default function HomePage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<"easy" | "medium" | "hard">("medium")
  const [timerEnabled, setTimerEnabled] = useState(false)

  const getHighScores = () => {
    if (typeof window !== "undefined") {
      return JSON.parse(localStorage.getItem("quizHighScores") || "[]").slice(0, 3)
    }
    return []
  }

  const highScores = getHighScores()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center px-4">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-6 text-primary">🧠</div>
            <span className="font-bold text-xl">QuizMaster</span>
          </div>
          <nav className="ml-auto flex items-center space-x-4 sm:space-x-6">
            <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground/80 hover:text-foreground">
              About
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Main Quiz Setup */}
            <div className="lg:col-span-2 space-y-6 sm:space-y-8">
              {/* Hero Section */}
              <div className="space-y-4 text-center sm:text-left">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                  Test Your Knowledge with
                  <span className="text-primary"> QuizMaster</span>
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground text-pretty">
                  Challenge yourself with engaging multiple-choice questions across various topics. Track your progress
                  and improve your knowledge!
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-2xl mb-2">▶️</div>
                    <h3 className="font-semibold">Interactive Quiz</h3>
                    <p className="text-sm text-muted-foreground">Engaging questions with instant feedback</p>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-2xl mb-2">🏆</div>
                    <h3 className="font-semibold">Score Tracking</h3>
                    <p className="text-sm text-muted-foreground">Monitor your performance and progress</p>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-2xl mb-2">⏰</div>
                    <h3 className="font-semibold">Timed Challenges</h3>
                    <p className="text-sm text-muted-foreground">Optional timers for added excitement</p>
                  </CardContent>
                </Card>
              </div>

              {/* Quiz Setup */}
              <Card className="text-left">
                <CardHeader>
                  <CardTitle>Start a New Quiz</CardTitle>
                  <CardDescription>Choose your difficulty level and begin your knowledge challenge</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Difficulty Level</label>
                    <div className="flex flex-wrap gap-2">
                      {(["easy", "medium", "hard"] as const).map((difficulty) => (
                        <Button
                          key={difficulty}
                          variant={selectedDifficulty === difficulty ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedDifficulty(difficulty)}
                          className="capitalize flex-1 sm:flex-none min-w-[80px]"
                        >
                          {difficulty}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch id="timer-mode" checked={timerEnabled} onCheckedChange={setTimerEnabled} />
                    <Label htmlFor="timer-mode" className="text-sm font-medium">
                      Enable Timer (30s per question)
                    </Label>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Quiz Details</p>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="secondary" className="capitalize">
                          {selectedDifficulty}
                        </Badge>
                        <span>•</span>
                        <span>10 Questions</span>
                        <span>•</span>
                        <span>Mixed Topics</span>
                        {timerEnabled && (
                          <>
                            <span>•</span>
                            <span className="flex items-center gap-1">⏰ Timed</span>
                          </>
                        )}
                      </div>
                    </div>

                    <Link href={`/quiz?difficulty=${selectedDifficulty}&timer=${timerEnabled}`}>
                      <Button size="lg" className="gap-2 w-full sm:w-auto">
                        ▶️ Start Quiz
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">🏆 High Scores</CardTitle>
                </CardHeader>
                <CardContent>
                  {highScores.length > 0 ? (
                    <div className="space-y-3">
                      {highScores.map((score: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant="outline" className="text-xs capitalize">
                                {score.difficulty}
                              </Badge>
                              {score.timerUsed && (
                                <Badge variant="secondary" className="text-xs">
                                  ⏰ Timed
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground truncate">
                              {new Date(score.date).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="font-bold text-primary">{score.percentage.toFixed(0)}%</p>
                            <p className="text-xs text-muted-foreground">
                              {score.score}/{score.total}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-muted-foreground">
                      <div className="text-2xl mb-2 opacity-50">🎯</div>
                      <p className="text-sm">No high scores yet</p>
                      <p className="text-xs">Complete a quiz to see your scores here</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">📈 Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="space-y-1">
                      <p className="text-2xl font-bold text-primary">{highScores.length}</p>
                      <p className="text-xs text-muted-foreground">Quizzes Taken</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold text-primary">
                        {highScores.length > 0
                          ? Math.round(
                              highScores.reduce((acc: number, score: any) => acc + score.percentage, 0) /
                                highScores.length,
                            )
                          : 0}
                        %
                      </p>
                      <p className="text-xs text-muted-foreground">Avg Score</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
