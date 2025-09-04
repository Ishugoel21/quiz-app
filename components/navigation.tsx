"use client"

import { Brain } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function Navigation() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="flex items-center space-x-2">
          <Brain className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl">QuizMaster</span>
        </Link>
        <nav className="ml-auto flex items-center space-x-6">
          <Link
            href="/"
            className={cn(
              "text-sm font-medium transition-colors hover:text-foreground",
              pathname === "/" ? "text-primary" : "text-foreground/80",
            )}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={cn(
              "text-sm font-medium transition-colors hover:text-foreground",
              pathname === "/about" ? "text-primary" : "text-foreground/80",
            )}
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  )
}
