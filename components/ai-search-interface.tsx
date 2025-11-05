"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Sparkles,
  Search,
  MapPin,
  Calendar,
  Briefcase,
  Star,
  BookmarkPlus,
  Building2,
  Users,
  Code,
  X,
  Plus,
} from "lucide-react"
import { Input } from "@/components/ui/input"

export function AISearchInterface() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [promptBuilder, setPromptBuilder] = useState({
    companyType: "Tech company",
    location: "Europe",
    teamSize: "50+ employees",
    role: "Frontend Developer",
    experience: "7+ years",
    skills: ["React", "TypeScript", "Figma"],
  })
  const [isPromptMode, setIsPromptMode] = useState(true)

  const [editingField, setEditingField] = useState<string | null>(null)
  const [tempValue, setTempValue] = useState("")

  const handleSearch = () => {
    setIsSearching(true)
    // Redirect to analysis workflow
    setTimeout(() => {
      window.location.href = "/analysis"
    }, 1000)
  }

  const handleNewSearch = () => {
    setSearchQuery("")
    setPromptBuilder({
      companyType: "Tech company",
      location: "Europe",
      teamSize: "50+ employees",
      role: "Frontend Developer",
      experience: "7+ years",
      skills: ["React", "TypeScript", "Figma"],
    })
    setIsPromptMode(true)
  }

  const startEditing = (field: string, value: string) => {
    setEditingField(field)
    setTempValue(value)
  }

  const saveEdit = (field: keyof typeof promptBuilder) => {
    if (tempValue.trim()) {
      setPromptBuilder((prev) => ({ ...prev, [field]: tempValue }))
    }
    setEditingField(null)
    setTempValue("")
  }

  const cancelEdit = () => {
    setEditingField(null)
    setTempValue("")
  }

  const addSkill = (skill: string) => {
    if (skill && !promptBuilder.skills.includes(skill)) {
      setPromptBuilder((prev) => ({
        ...prev,
        skills: [...prev.skills, skill],
      }))
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setPromptBuilder((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove),
    }))
  }

  const generatePromptText = () => {
    return `We are a ${promptBuilder.companyType} based in ${promptBuilder.location} with ${promptBuilder.teamSize}. We are hiring a ${promptBuilder.role} with ${promptBuilder.experience} experience who is skilled in ${promptBuilder.skills.join(", ")}.`
  }

  const updatePromptField = (field: keyof typeof promptBuilder, value: string) => {
    setPromptBuilder((prev) => ({ ...prev, [field]: value }))
  }

  const EditableBadge = ({
    field,
    value,
    icon: Icon,
    colorClass,
  }: {
    field: keyof typeof promptBuilder
    value: string
    icon: React.ElementType
    colorClass: string
  }) => {
    const isEditing = editingField === field

    if (isEditing) {
      return (
        <div className="inline-flex items-center gap-2">
          <Input
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit(field)
              if (e.key === "Escape") cancelEdit()
            }}
            className="h-10 w-48 text-base"
            autoFocus
            onBlur={() => saveEdit(field)}
          />
        </div>
      )
    }

    return (
      <Badge
        variant="secondary"
        className={`${colorClass} px-4 py-2 text-base cursor-pointer hover:opacity-80 transition-opacity`}
        onClick={() => startEditing(field, value)}
      >
        <Icon className="w-4 h-4 mr-1.5" />
        {value}
      </Badge>
    )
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
              <Button variant="outline" size="sm" onClick={handleNewSearch}>
                New search
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <p className="text-muted-foreground mb-6">Find great candidates, wherever they are.</p>

          {/* Search Interface */}
          <Card className="border-border/50 shadow-lg">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-6 h-6 text-primary" />
                  <CardTitle className="text-2xl">AI-Powered Candidate Search</CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={isPromptMode ? "default" : "outline"}
                    size="default"
                    onClick={() => setIsPromptMode(true)}
                  >
                    Prompt Builder
                  </Button>
                  <Button
                    variant={!isPromptMode ? "default" : "outline"}
                    size="default"
                    onClick={() => setIsPromptMode(false)}
                  >
                    Free Text
                  </Button>
                </div>
              </div>
              <CardDescription className="text-base mt-2">
                {isPromptMode
                  ? "Build your search using interactive tags and filters."
                  : "Describe your ideal candidate and let our AI find the perfect matches from our global talent pool."}
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-8">
              {isPromptMode ? (
                <div className="space-y-8">
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-10 border border-purple-200">
                    <div className="flex flex-wrap items-center gap-3 text-xl leading-relaxed">
                      <span className="font-medium">We are a</span>
                      <EditableBadge
                        field="companyType"
                        value={promptBuilder.companyType}
                        icon={Building2}
                        colorClass="bg-purple-100 text-purple-700 hover:bg-purple-200"
                      />
                      <span className="font-medium">based in</span>
                      <EditableBadge
                        field="location"
                        value={promptBuilder.location}
                        icon={MapPin}
                        colorClass="bg-pink-100 text-pink-700 hover:bg-pink-200"
                      />
                      <span className="font-medium">with</span>
                      <EditableBadge
                        field="teamSize"
                        value={promptBuilder.teamSize}
                        icon={Users}
                        colorClass="bg-green-100 text-green-700 hover:bg-green-200"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xl leading-relaxed mt-6">
                      <span className="font-medium">We are hiring a</span>
                      <EditableBadge
                        field="role"
                        value={promptBuilder.role}
                        icon={Briefcase}
                        colorClass="bg-orange-100 text-orange-700 hover:bg-orange-200"
                      />
                      <span className="font-medium">with</span>
                      <EditableBadge
                        field="experience"
                        value={promptBuilder.experience}
                        icon={Calendar}
                        colorClass="bg-blue-100 text-blue-700 hover:bg-blue-200"
                      />
                      <span className="font-medium">experience who is skilled in</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-6">
                      {promptBuilder.skills.map((skill, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="bg-teal-100 text-teal-700 px-4 py-2 text-base cursor-pointer hover:bg-teal-200 group transition-colors"
                        >
                          <Code className="w-4 h-4 mr-1.5" />
                          {skill}
                          <X
                            className="w-4 h-4 ml-1.5 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                            onClick={(e) => {
                              e.stopPropagation()
                              removeSkill(skill)
                            }}
                          />
                        </Badge>
                      ))}
                      <Badge
                        variant="outline"
                        className="px-4 py-2 text-base cursor-pointer hover:bg-muted border-dashed transition-colors"
                        onClick={() => {
                          const newSkill = prompt("Add skill:")
                          if (newSkill) addSkill(newSkill)
                        }}
                      >
                        <Plus className="w-4 h-4 mr-1.5" />
                        Add skill
                      </Badge>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <Button onClick={handleSearch} disabled={isSearching} size="lg" className="px-12 py-6 text-lg">
                      {isSearching ? (
                        <>
                          <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                          Searching...
                        </>
                      ) : (
                        <>
                          <Search className="w-5 h-5 mr-2" />
                          Search with AI
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <Input
                      value={searchQuery || generatePromptText()}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g., Senior React developer in San Francisco with startup experience"
                      className="text-base py-3 pr-32"
                    />
                    <Button
                      onClick={handleSearch}
                      disabled={(!searchQuery.trim() && !isPromptMode) || isSearching}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      size="sm"
                    >
                      {isSearching ? (
                        <>
                          <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                          Searching...
                        </>
                      ) : (
                        <>
                          <Search className="w-4 h-4 mr-2" />
                          Search with AI
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Quick Filters */}
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                      onClick={() => updatePromptField("location", "Europe")}
                    >
                      <MapPin className="w-3 h-3 mr-1" />
                      Europe
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                      onClick={() => updatePromptField("experience", "7+ years")}
                    >
                      <Calendar className="w-3 h-3 mr-1" />
                      7+ years
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                      onClick={() => updatePromptField("role", "Software Engineer")}
                    >
                      <Briefcase className="w-3 h-3 mr-1" />
                      Software Engineer
                    </Badge>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Searches */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-border/50 hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  Recent
                </Badge>
                <span className="text-xs text-muted-foreground">2 hours ago</span>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-medium mb-2">Full stack engineer in Europe with 7+ years of experience in fintech</h3>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>24 candidates found</span>
                <Button variant="ghost" size="sm">
                  View results
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  Recent
                </Badge>
                <span className="text-xs text-muted-foreground">1 day ago</span>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-medium mb-2">Senior Product Manager with B2B SaaS experience</h3>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>18 candidates found</span>
                <Button variant="ghost" size="sm">
                  View results
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  Recent
                </Badge>
                <span className="text-xs text-muted-foreground">3 days ago</span>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-medium mb-2">DevOps Engineer with Kubernetes and AWS expertise</h3>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>31 candidates found</span>
                <Button variant="ghost" size="sm">
                  View results
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-8 border-border/50 bg-accent/20">
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Sparkles className="w-5 h-5 text-primary mr-2" />
              Search Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium mb-2">Be specific about requirements</h4>
                <p className="text-muted-foreground">
                  Include years of experience, specific technologies, and location preferences for better matches.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Use natural language</h4>
                <p className="text-muted-foreground">
                  Describe your ideal candidate as you would to a recruiter - our AI understands context.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Include company culture fit</h4>
                <p className="text-muted-foreground">
                  Mention startup experience, remote work preferences, or industry background.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Specify soft skills</h4>
                <p className="text-muted-foreground">
                  Leadership experience, communication skills, or team collaboration preferences.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
