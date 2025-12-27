"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function ApplyForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    currentClients: "",
    revenueModel: "",
    monthlyRevenue: "",
    willingness: "",
    additionalInfo: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Handle form submission here
    setTimeout(() => {
      setIsSubmitting(false)
      alert("Application submitted. We'll review and respond within 48 hours.")
    }, 1000)
  }

  return (
    <section className="flex min-h-screen items-center justify-center px-6 pt-24 sm:px-8">
      <div className="mx-auto w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="mb-12"
        >
          <h1 className="mb-4 text-3xl font-medium sm:text-4xl">
            Apply to work with FLUWO
          </h1>
          <p className="text-muted-foreground">
            We work with a select number of coaches. This assessment helps us
            determine fit. Not everyone is accepted.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="currentClients">
              Do you currently have paying 1-on-1 coaching clients?
            </Label>
            <Select
              required
              value={formData.currentClients}
              onValueChange={(value) =>
                setFormData({ ...formData, currentClients: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="revenueModel">
              What is your current primary revenue model?
            </Label>
            <Select
              required
              value={formData.revenueModel}
              onValueChange={(value) =>
                setFormData({ ...formData, revenueModel: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1on1">1-on-1 coaching only</SelectItem>
                <SelectItem value="group">Group coaching</SelectItem>
                <SelectItem value="hybrid">Hybrid (coaching + other)</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="monthlyRevenue">
              What is your approximate monthly revenue from coaching?
            </Label>
            <Select
              required
              value={formData.monthlyRevenue}
              onValueChange={(value) =>
                setFormData({ ...formData, monthlyRevenue: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-5k">$0 - $5,000</SelectItem>
                <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                <SelectItem value="25k+">$25,000+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="willingness">
              Are you willing to hand over execution and trust our process?
            </Label>
            <Select
              required
              value={formData.willingness}
              onValueChange={(value) =>
                setFormData({ ...formData, willingness: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes, completely</SelectItem>
                <SelectItem value="mostly">Mostly, with some input</SelectItem>
                <SelectItem value="no">No, I need control</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="additionalInfo">
              Anything else we should know? (Optional)
            </Label>
            <Textarea
              id="additionalInfo"
              rows={4}
              value={formData.additionalInfo}
              onChange={(e) =>
                setFormData({ ...formData, additionalInfo: e.target.value })
              }
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </motion.form>
      </div>
    </section>
  )
}

