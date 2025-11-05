"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Users,
  Building2,
  Target,
  CheckCircle,
  Loader2,
  ArrowRight,
  Sparkles,
  Database,
  TrendingUp,
} from "lucide-react"

const analysisSteps = [
  {
    id: 1,
    title: "Talent Pool Creation",
    description: "Building comprehensive candidate database from multiple sources",
    icon: Database,
    duration: 3000,
  },
  {
    id: 2,
    title: "Competitor Analysis",
    description: "Scanning competitor companies for similar roles and talent",
    icon: Building2,
    duration: 4000,
  },
  {
    id: 3,
    title: "Ideal Profile Generation",
    description: "Creating ideal candidate profile based on requirements",
    icon: Target,
    duration: 2500,
  },
  {
    id: 4,
    title: "Candidate Matching",
    description: "Finding and ranking the most suitable candidates",
    icon: Users,
    duration: 3500,
  },
]

export function AnalysisWorkflow() {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (currentStep < analysisSteps.length) {
      const step = analysisSteps[currentStep]
      const interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + 100 / (step.duration / 100)
          if (newProgress >= 100) {
            clearInterval(interval)
            setTimeout(() => {
              if (currentStep < analysisSteps.length - 1) {
                setCurrentStep(currentStep + 1)
                setProgress(0)
              } else {
                setIsComplete(true)
                setTimeout(() => {
                  window.location.href = "/results"
                }, 2000)
              }
            }, 500)
            return 100
          }
          return newProgress
        })
      }, 100)

      return () => clearInterval(interval)
    }
  }, [currentStep])

  const handleViewResults = () => {
    window.location.href = "/results"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-semibold text-foreground">AI Analysis in Progress</h1>
              </div>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              Processing
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Search Query Display */}
        <Card className="mb-8 border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Search className="w-5 h-5 text-primary mr-2" />
              Search Query
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-accent/20 rounded-lg p-4">
              <p className="text-foreground font-medium">"Software engineer in Europe with 7+ years of experience"</p>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Steps */}
        <div className="space-y-6">
          {analysisSteps.map((step, index) => {
            const Icon = step.icon
            const isActive = index === currentStep
            const isCompleted = index < currentStep || isComplete
            const isPending = index > currentStep && !isComplete

            return (
              <Card
                key={step.id}
                className={`
                  border-border/50 transition-all duration-500
                  ${isActive ? "shadow-lg border-primary/50 bg-primary/5" : ""}
                  ${isCompleted ? "bg-accent/10" : ""}
                `}
              >
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div
                      className={`
                        w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                        ${
                          isCompleted
                            ? "bg-green-500 text-white"
                            : isActive
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                        }
                      `}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : isActive ? (
                        <Loader2 className="w-6 h-6 animate-spin" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                      <CardDescription className="text-base">{step.description}</CardDescription>
                    </div>
                    <div className="text-right">
                      {isCompleted && (
                        <Badge variant="secondary" className="bg-green-100 text-green-700">
                          Complete
                        </Badge>
                      )}
                      {isActive && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          Processing
                        </Badge>
                      )}
                      {isPending && <Badge variant="outline">Pending</Badge>}
                    </div>
                  </div>
                </CardHeader>
                {isActive && (
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-foreground font-medium">{Math.round(progress)}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  </CardContent>
                )}
              </Card>
            )
          })}
        </div>

        {/* Completion State */}
        {isComplete && (
          <Card className="mt-8 border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/20">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-green-700 dark:text-green-300">Analysis Complete!</CardTitle>
                  <CardDescription className="text-green-600 dark:text-green-400">
                    Found 47 potential candidates matching your criteria
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-700 dark:text-green-300">47</div>
                    <div className="text-sm text-green-600 dark:text-green-400">Total Candidates</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-700 dark:text-green-300">12</div>
                    <div className="text-sm text-green-600 dark:text-green-400">Perfect Matches</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-700 dark:text-green-300">8</div>
                    <div className="text-sm text-green-600 dark:text-green-400">Companies Analyzed</div>
                  </div>
                </div>
                <Button onClick={handleViewResults} size="lg" className="ml-6">
                  View Results
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Real-time Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950/20 flex items-center justify-center">
                  <Database className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold">2.4M+</div>
                  <div className="text-sm text-muted-foreground">Profiles Scanned</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-950/20 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold">150+</div>
                  <div className="text-sm text-muted-foreground">Companies Analyzed</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-950/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold">94%</div>
                  <div className="text-sm text-muted-foreground">Match Accuracy</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
