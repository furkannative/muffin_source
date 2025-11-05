"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Star,
  BookmarkPlus,
  Mail,
  MessageSquare,
  MoreHorizontal,
  Filter,
  X,
  Users,
  TrendingUp,
  Clock,
  Target,
} from "lucide-react"

const candidates = [
  {
    id: 1,
    name: "Jamile Musa",
    title: "Fullstack engineer",
    location: "Brussels, Belgium",
    flag: "🇧🇪",
    companies: ["ELIXIR", "FINTECH", "REMOTE"],
    aiSummary: "Experienced fullstack developer with 8+ years in fintech. Strong React and Node.js skills.",
    avatar: "/professional-woman-developer.png",
    matchScore: 95,
    experience: "8 years",
    availability: "2 weeks",
    salary: "$120k",
    lastActive: "2 days ago",
  },
  {
    id: 2,
    name: "Jack Craig",
    title: "Backend engineer",
    location: "London, United Kingdom",
    flag: "🇬🇧",
    companies: ["ELIXIR", "PHOENIX", "APPLE"],
    aiSummary: "Senior backend engineer specializing in distributed systems and microservices architecture.",
    avatar: "/professional-man-developer.png",
    matchScore: 92,
    experience: "10 years",
    availability: "1 month",
    salary: "$140k",
    lastActive: "1 day ago",
  },
  {
    id: 3,
    name: "Grace Clark",
    title: "Fullstack engineer",
    location: "Amsterdam, Netherlands",
    flag: "🇳🇱",
    companies: ["ELIXIR", "FINTECH"],
    aiSummary: "Full-stack developer with expertise in modern web technologies and agile methodologies.",
    avatar: "/professional-woman-engineer.png",
    matchScore: 89,
    experience: "6 years",
    availability: "Immediate",
    salary: "$110k",
    lastActive: "5 hours ago",
  },
  {
    id: 4,
    name: "Aadi Chopra",
    title: "Senior engineer",
    location: "Helsinki, Finland",
    flag: "🇫🇮",
    companies: ["ELIXIR", "GAME DESIGN", "APPLE"],
    aiSummary: "Senior software engineer with game development background and mobile app expertise.",
    avatar: "/professional-engineer.png",
    matchScore: 87,
    experience: "12 years",
    availability: "3 weeks",
    salary: "$130k",
    lastActive: "1 week ago",
  },
]

export function CandidateResultsTable() {
  const [searchQuery] = useState("Software engineer in Europe with 7+ years of experience")
  const [selectedCandidates, setSelectedCandidates] = useState<number[]>([])

  const toggleCandidateSelection = (candidateId: number) => {
    setSelectedCandidates((prev) =>
      prev.includes(candidateId) ? prev.filter((id) => id !== candidateId) : [...prev, candidateId],
    )
  }

  const handleViewCandidate = (candidateId: number) => {
    window.location.href = `/candidate/${candidateId}`
  }

  const handleInviteToInterview = () => {
    window.location.href = "/email"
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
                  <div className="w-4 h-4 rounded bg-primary-foreground"></div>
                </div>
                <h1 className="text-xl font-semibold text-foreground">Sourcing</h1>
              </div>
              <Star className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <BookmarkPlus className="w-4 h-4 mr-2" />
                Bookmarked candidates
              </Button>
              <Button variant="outline" size="sm">
                New search
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Search Query Display */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground mb-2">Find great candidates, wherever they are.</p>
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-2xl">
              <Badge
                variant="secondary"
                className="absolute -top-2 left-4 bg-primary text-primary-foreground px-2 py-1 text-xs z-10"
              >
                Software engineer in Europe with 7+ years of experience
              </Badge>
              <div className="bg-primary/10 rounded-lg p-4 pt-6 border border-primary/20">
                <div className="flex items-center justify-between">
                  <span className="text-foreground font-medium">{searchQuery}</span>
                  <Button variant="ghost" size="sm">
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm">
              New search
            </Button>
          </div>
        </div>

        {/* Project stats section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-border/50 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Candidates</p>
                  <p className="text-3xl font-bold text-foreground">1,250</p>
                  <p className="text-xs text-green-600 mt-1 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +12% from last search
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">High Match</p>
                  <p className="text-3xl font-bold text-foreground">342</p>
                  <p className="text-xs text-muted-foreground mt-1">90%+ match score</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Avg Response Time</p>
                  <p className="text-3xl font-bold text-foreground">2.4d</p>
                  <p className="text-xs text-muted-foreground mt-1">Based on history</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Contacted</p>
                  <p className="text-3xl font-bold text-foreground">87</p>
                  <p className="text-xs text-muted-foreground mt-1">This month</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold">Candidates</h2>
            <Badge variant="secondary" className="bg-accent text-accent-foreground">
              1-4 of 1,250 records
            </Badge>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            {selectedCandidates.length > 0 && (
              <Button onClick={handleInviteToInterview} size="sm">
                Invite to Interview ({selectedCandidates.length})
              </Button>
            )}
          </div>
        </div>

        <Card className="border-border/50 shadow-lg">
          <CardHeader className="pb-4">
            <div className="grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground">
              <div className="col-span-3">NAME</div>
              <div className="col-span-2">LOCATION</div>
              <div className="col-span-2">EXPERIENCE</div>
              <div className="col-span-2">AVAILABILITY</div>
              <div className="col-span-2">SALARY</div>
              <div className="col-span-1">MATCH</div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-0">
              {candidates.map((candidate, index) => (
                <div
                  key={candidate.id}
                  className={`
                    grid grid-cols-12 gap-4 p-6 hover:bg-accent/20 transition-all cursor-pointer
                    ${index !== candidates.length - 1 ? "border-b border-border/30" : ""}
                    ${selectedCandidates.includes(candidate.id) ? "bg-primary/5 border-primary/20" : ""}
                  `}
                  onClick={() => handleViewCandidate(candidate.id)}
                >
                  <div className="col-span-3 flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={selectedCandidates.includes(candidate.id)}
                      onChange={(e) => {
                        e.stopPropagation()
                        toggleCandidateSelection(candidate.id)
                      }}
                      className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                    />
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={candidate.avatar || "/placeholder.svg"} alt={candidate.name} />
                      <AvatarFallback>
                        {candidate.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-foreground">{candidate.name}</div>
                      <div className="text-sm text-muted-foreground">{candidate.title}</div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {candidate.companies.slice(0, 2).map((company) => (
                          <Badge key={company} variant="secondary" className="text-xs">
                            {company}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-2 flex items-center space-x-2">
                    <span className="text-lg">{candidate.flag}</span>
                    <div>
                      <div className="text-foreground text-sm">{candidate.location.split(",")[0]}</div>
                      <div className="text-xs text-muted-foreground">{candidate.location.split(",")[1]}</div>
                    </div>
                  </div>

                  <div className="col-span-2 flex items-center">
                    <div>
                      <div className="text-foreground font-medium">{candidate.experience}</div>
                      <div className="text-xs text-muted-foreground">Professional exp.</div>
                    </div>
                  </div>

                  <div className="col-span-2 flex items-center">
                    <div>
                      <div className="text-foreground font-medium">{candidate.availability}</div>
                      <div className="text-xs text-muted-foreground">Last active: {candidate.lastActive}</div>
                    </div>
                  </div>

                  <div className="col-span-2 flex items-center">
                    <div>
                      <div className="text-foreground font-medium">{candidate.salary}</div>
                      <div className="text-xs text-muted-foreground">Expected salary</div>
                    </div>
                  </div>

                  <div className="col-span-1 flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-sm font-bold text-green-600">{candidate.matchScore}%</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-sm text-muted-foreground">1-4 of 1,250 records</p>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>

        {/* Action Panel */}
        {selectedCandidates.length > 0 && (
          <Card className="fixed bottom-6 left-1/2 transform -translate-x-1/2 border-border/50 shadow-xl bg-card/95 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium">
                  {selectedCandidates.length} candidate{selectedCandidates.length > 1 ? "s" : ""} selected
                </span>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <BookmarkPlus className="w-4 h-4 mr-2" />
                    Save to list
                  </Button>
                  <Button onClick={handleInviteToInterview} size="sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Invite to Interview
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
