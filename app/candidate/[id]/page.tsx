import { CandidateDetailPage } from "@/components/candidate-detail-page"

export default function CandidatePage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <CandidateDetailPage candidateId={params.id} />
    </div>
  )
}
