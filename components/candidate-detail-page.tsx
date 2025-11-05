"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  MapPin,
  Mail,
  Phone,
  Linkedin,
  Github,
  Globe,
  Calendar,
  Building2,
  Award,
  Star,
  Play,
  Pause,
  Volume2,
  Maximize,
  Eye,
  MessageSquare,
  UserPlus,
  MoreHorizontal,
  Check,
} from "lucide-react"

interface CandidateDetailPageProps {
  candidateId: string
}

const candidateData = {
  1: {
    name: "Anne Smith",
    title: "HR Manager",
    location: "Tokyo, Japan",
    flag: "🇯🇵",
    avatar: "/professional-woman-hr.png",
    aiScore: 95,
    email: "anne.smith@example.com",
    phone: "+81 90-1234-5678",
    linkedin: "linkedin.com/in/annesmith",
    github: "github.com/annesmith",
    website: "annesmith.dev",
    summary:
      "Experienced HR Manager with 8+ years in talent acquisition and employee development. Proven track record in building high-performing teams and implementing innovative recruitment strategies.",
    experience: [
      {
        company: "TechCorp Japan",
        role: "Senior HR Manager",
        duration: "2021 - Present",
        description: "Leading talent acquisition for 200+ employee tech company. Reduced time-to-hire by 40%.",
      },
      {
        company: "StartupHub Tokyo",
        role: "HR Business Partner",
        duration: "2019 - 2021",
        description: "Managed HR operations for multiple startups. Implemented performance management systems.",
      },
    ],
    education: [
      {
        institution: "University of Tokyo",
        degree: "Master of Business Administration",
        year: "2018",
      },
      {
        institution: "Waseda University",
        degree: "Bachelor of Psychology",
        year: "2016",
      },
    ],
    skills: ["Talent Acquisition", "Performance Management", "Employee Relations", "HR Analytics", "Leadership"],
    languages: ["Japanese (Native)", "English (Fluent)", "Mandarin (Conversational)"],
    pipelineStatus: "shortlist",
  },
}

const pipelineSteps = [
  { id: "sourced", title: "Sourced", icon: UserPlus, completed: true },
  { id: "shortlist", title: "Shortlisted", icon: Star, completed: true },
  { id: "interview", title: "Interview Scheduled", icon: Calendar, completed: false },
  { id: "offer", title: "Offer Extended", icon: Award, completed: false },
  { id: "hired", title: "Hired", icon: Building2, completed: false },
]

export function CandidateDetailPage({ candidateId }: CandidateDetailPageProps) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [currentTab, setCurrentTab] = useState("profile")

  const candidate = candidateData[candidateId as keyof typeof candidateData] || candidateData[1]

  const handleBack = () => {
    window.history.back()
  }

  const handleSendEmail = () => {
    window.location.href = "/email"
  }

  const toggleVideo = () => {
    setIsVideoPlaying(!isVideoPlaying)
  }

  const currentStepIndex = pipelineSteps.findIndex((step) => step.id === candidate.pipelineStatus)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={handleBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Results
              </Button>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Profile
              </Button>
              <Button onClick={handleSendEmail} size="sm">
                Watch AI Interview
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Pipeline & Actions */}
          <div className="lg:col-span-1">
            {/* Pipeline Status - Step by Step Format */}
            <Card className="border-border/50 shadow-lg bg-primary text-primary-foreground h-full">
              <CardHeader>
                <CardTitle className="text-lg text-primary-foreground">Recruitment Pipeline</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Track {candidate.name.split(" ")[0]}'s progress
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {pipelineSteps.map((step, index) => {
                  const Icon = step.icon
                  const isActive = index === currentStepIndex
                  const isCompleted = index < currentStepIndex
                  const isLast = index === pipelineSteps.length - 1

                  return (
                    <div key={step.id} className="relative">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`
                            w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-all
                            ${
                              isCompleted
                                ? "bg-primary-foreground text-primary"
                                : isActive
                                  ? "bg-primary-foreground/20 text-primary-foreground border-2 border-primary-foreground"
                                  : "bg-primary-foreground/10 text-primary-foreground/60"
                            }
                          `}
                        >
                          {isCompleted ? <Check className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                        </div>
                        <div className="flex-1">
                          <div
                            className={`
                              font-medium text-lg
                              ${isCompleted || isActive ? "text-primary-foreground" : "text-primary-foreground/60"}
                            `}
                          >
                            {step.title}
                          </div>
                          {isActive && (
                            <div className="text-sm text-primary-foreground/80 mt-1 font-medium">
                              Current stage - {new Date().toLocaleDateString()}
                            </div>
                          )}
                          {isCompleted && (
                            <div className="text-sm text-primary-foreground/80 mt-1">
                              Completed on {new Date(Date.now() - (index + 1) * 86400000).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Vertical connector line between steps */}
                      {!isLast && (
                        <div className="ml-6 mt-4 mb-4 w-0.5 h-12 bg-primary-foreground/20"></div>
                      )}
                      
                      {/* Additional details for each step */}
                      {isActive && (
                        <div className="ml-16 mt-2 p-3 bg-primary-foreground/10 rounded-md">
                          <p className="text-sm text-primary-foreground/90">
                            {step.id === "sourced" && "Candidate was sourced from LinkedIn on "}
                            {step.id === "shortlist" && "Candidate was shortlisted after resume review on "}
                            {step.id === "interview" && "Interview scheduled with hiring manager for "}
                            {step.id === "offer" && "Offer letter is being prepared, expected to send by "}
                            {step.id === "hired" && "Candidate accepted offer on "}
                            {new Date().toLocaleDateString()}
                          </p>
                          {(step.id === "shortlist" || step.id === "interview") && (
                            <Button variant="secondary" size="sm" className="mt-2 bg-primary-foreground/20 hover:bg-primary-foreground/30">
                              {step.id === "shortlist" ? "Schedule Interview" : "View Interview Details"}
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
                
                {/* Additional actions at the bottom of the pipeline */}
                <div className="pt-4 border-t border-primary-foreground/20">
                  <Button variant="secondary" className="w-full bg-primary-foreground/20 hover:bg-primary-foreground/30">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Add Note to Pipeline
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Candidate Header */}
            <Card className="border-border/50 shadow-lg mb-6">
              <CardContent className="p-6">
                <div className="flex items-start space-x-6">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={candidate.avatar || "/placeholder.svg"} alt={candidate.name} />
                    <AvatarFallback className="text-xl">
                      {candidate.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h1 className="text-2xl font-bold text-foreground mb-1">{candidate.name}</h1>
                        <p className="text-lg text-muted-foreground mb-2">{candidate.title}</p>
                        <div className="flex items-center space-x-2 text-muted-foreground mb-4">
                          <span className="text-lg">{candidate.flag}</span>
                          <MapPin className="w-4 h-4" />
                          <span>{candidate.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button onClick={handleSendEmail}>
                          <Mail className="w-4 h-4 mr-2" />
                          Send Email
                        </Button>
                        <Button variant="outline">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Message
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{candidate.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{candidate.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Linkedin className="w-4 h-4 text-muted-foreground" />
                        <span>{candidate.linkedin}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Github className="w-4 h-4 text-muted-foreground" />
                        <span>{candidate.github}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-muted-foreground" />
                        <span>{candidate.website}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Information Tabs */}
            <Tabs value={currentTab} onValueChange={setCurrentTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="education">Education</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
              </TabsList>

              <TabsContent value="profile" className="mt-6">
                <Card className="border-border/50 shadow-lg">
                  <CardHeader>
                    <CardTitle>Professional Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{candidate.summary}</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="experience" className="mt-6">
                <div className="space-y-4">
                  {candidate.experience.map((exp, index) => (
                    <Card key={index} className="border-border/50 shadow-lg">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{exp.role}</CardTitle>
                            <CardDescription className="text-base">{exp.company}</CardDescription>
                          </div>
                          <Badge variant="secondary">{exp.duration}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{exp.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="education" className="mt-6">
                <div className="space-y-4">
                  {candidate.education.map((edu, index) => (
                    <Card key={index} className="border-border/50 shadow-lg">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{edu.degree}</CardTitle>
                            <CardDescription className="text-base">{edu.institution}</CardDescription>
                          </div>
                          <Badge variant="secondary">{edu.year}</Badge>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="skills" className="mt-6">
                <Card className="border-border/50 shadow-lg">
                  <CardHeader>
                    <CardTitle>Technical Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {candidate.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="px-3 py-1">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">Languages</h4>
                      <div className="space-y-2">
                        {candidate.languages.map((language) => (
                          <div key={language} className="text-muted-foreground">
                            {language}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
