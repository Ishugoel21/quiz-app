import type { Question } from "@/types/quiz"

// Open Trivia DB API integration
const TRIVIA_API_BASE = "https://opentdb.com/api.php"

interface TriviaQuestion {
  category: string
  type: string
  difficulty: string
  question: string
  correct_answer: string
  incorrect_answers: string[]
}

interface TriviaResponse {
  response_code: number
  results: TriviaQuestion[]
}

export async function fetchQuizQuestions(amount = 10, difficulty?: "easy" | "medium" | "hard"): Promise<Question[]> {
  try {
    const params = new URLSearchParams({
      amount: amount.toString(),
      type: "multiple",
    })

    if (difficulty) {
      params.append("difficulty", difficulty)
    }

    const response = await fetch(`${TRIVIA_API_BASE}?${params}`)

    if (!response.ok) {
      throw new Error("Failed to fetch questions")
    }

    const data: TriviaResponse = await response.json()

    if (data.response_code !== 0) {
      throw new Error("API returned error code")
    }

    return data.results.map((item, index) => {
      // Decode HTML entities
      const question = decodeHtmlEntities(item.question)
      const correctAnswer = decodeHtmlEntities(item.correct_answer)
      const incorrectAnswers = item.incorrect_answers.map(decodeHtmlEntities)

      // Shuffle options and track correct answer position
      const options = [...incorrectAnswers, correctAnswer]
      const correctIndex = options.length - 1

      // Fisher-Yates shuffle
      for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[options[i], options[j]] = [options[j], options[i]]

        // Track where the correct answer ended up
        if (i === correctIndex) {
          // Correct answer was moved to position j
          return {
            id: `q-${index}`,
            question,
            options,
            correctAnswer: j,
            difficulty: item.difficulty as "easy" | "medium" | "hard",
            category: item.category,
          }
        } else if (j === correctIndex) {
          // Correct answer was moved to position i
          return {
            id: `q-${index}`,
            question,
            options,
            correctAnswer: i,
            difficulty: item.difficulty as "easy" | "medium" | "hard",
            category: item.category,
          }
        }
      }

      // If no swaps affected the correct answer, it's still at the end
      return {
        id: `q-${index}`,
        question,
        options,
        correctAnswer: options.findIndex((opt) => opt === correctAnswer),
        difficulty: item.difficulty as "easy" | "medium" | "hard",
        category: item.category,
      }
    })
  } catch (error) {
    console.error("Error fetching quiz questions:", error)
    // Return fallback questions
    return getFallbackQuestions()
  }
}

function decodeHtmlEntities(text: string): string {
  const textarea = document.createElement("textarea")
  textarea.innerHTML = text
  return textarea.value
}

function getFallbackQuestions(): Question[] {
  return [
    {
      id: "fallback-1",
      question: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      correctAnswer: 2,
      difficulty: "easy",
      category: "Geography",
    },
    {
      id: "fallback-2",
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      correctAnswer: 1,
      difficulty: "easy",
      category: "Science",
    },
    {
      id: "fallback-3",
      question: "What is 2 + 2?",
      options: ["3", "4", "5", "6"],
      correctAnswer: 1,
      difficulty: "easy",
      category: "Mathematics",
    },
    {
      id: "fallback-4",
      question: "Who painted the Mona Lisa?",
      options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
      correctAnswer: 2,
      difficulty: "medium",
      category: "Art",
    },
    {
      id: "fallback-5",
      question: "What is the largest ocean on Earth?",
      options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
      correctAnswer: 3,
      difficulty: "easy",
      category: "Geography",
    },
  ]
}
