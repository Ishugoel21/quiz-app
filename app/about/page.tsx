import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Target, Users, Zap, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="flex items-center space-x-2">
            <Brain className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">QuizMaster</span>
          </div>
          <nav className="ml-auto flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground">
              Home
            </Link>
            <Link href="/about" className="text-sm font-medium text-primary">
              About
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Back Button */}
          <Link href="/">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-balance">
              About <span className="text-primary">QuizMaster</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              An engaging quiz application designed to test your knowledge across various topics while providing instant
              feedback and detailed results.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Interactive Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Engage with carefully curated multiple-choice questions that challenge your understanding and help
                  reinforce learning through immediate feedback.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Real-time Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Track your progress through each quiz with visual indicators, see your score in real-time, and
                  understand your performance patterns.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  Adaptive Difficulty
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Choose from easy, medium, or hard difficulty levels to match your current knowledge and gradually
                  increase the challenge as you improve.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Detailed Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get comprehensive results showing which questions you answered correctly, detailed explanations, and
                  performance insights to guide your learning.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* How It Works */}
          <Card>
            <CardHeader>
              <CardTitle>How QuizMaster Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  <h3 className="font-semibold">Choose Difficulty</h3>
                  <p className="text-sm text-muted-foreground">
                    Select your preferred difficulty level to get questions that match your knowledge.
                  </p>
                </div>

                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-primary font-bold">2</span>
                  </div>
                  <h3 className="font-semibold">Answer Questions</h3>
                  <p className="text-sm text-muted-foreground">
                    Work through 10 multiple-choice questions at your own pace with clear progress tracking.
                  </p>
                </div>

                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-primary font-bold">3</span>
                  </div>
                  <h3 className="font-semibold">Review Results</h3>
                  <p className="text-sm text-muted-foreground">
                    Get detailed feedback on your performance with insights to help improve your knowledge.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technical Details */}
          <Card>
            <CardHeader>
              <CardTitle>Technical Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <h4 className="font-semibold">Question Sources</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Open Trivia Database API integration</li>
                    <li>• Fallback questions for offline use</li>
                    <li>• Multiple categories and difficulties</li>
                    <li>• HTML entity decoding for clean display</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">User Experience</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Responsive design for all devices</li>
                    <li>• Progress tracking and visual feedback</li>
                    <li>• Detailed results and performance analytics</li>
                    <li>• Clean, accessible interface design</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center space-y-4 pt-8">
            <h2 className="text-2xl font-bold">Ready to Test Your Knowledge?</h2>
            <p className="text-muted-foreground">Start your first quiz and see how much you know!</p>
            <Link href="/">
              <Button size="lg" className="gap-2">
                <Brain className="h-4 w-4" />
                Start Quiz Now
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
