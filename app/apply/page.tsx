import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { ApplyForm } from "@/components/apply-form"

export const metadata: Metadata = {
  title: "Apply — FLUWO",
  description: "Apply to work with FLUWO. Not everyone is accepted.",
}

export default function ApplyPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ApplyForm />
    </main>
  )
}

