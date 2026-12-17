"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Student Basic",
    price: "Free",
    description: "Perfect for students getting started with online learning.",
    features: [
      "Access to free courses",
      "Basic AI Tutor assistance",
      "Progress tracking",
      "Community forum access",
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    name: "Pro Learner",
    price: "$19",
    period: "/month",
    description: "Unlock the full potential with advanced AI features.",
    features: [
      "Everything in Basic",
      "Unlimited AI Tutor Chat",
      "AI Study Planner & Summarizer",
      "Priority Support",
      "Certificate generation",
    ],
    buttonText: "Subscribe Now",
    popular: true,
  },
  {
    name: "Institution",
    price: "Custom",
    description: "For schools and universities needing full control.",
    features: [
      "Custom branding",
      "Advanced teacher analytics",
      "Admin dashboard",
      "API access",
      "Dedicated account manager",
    ],
    buttonText: "Contact Sales",
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Simple, transparent pricing</h2>
          <p className="text-lg text-muted-foreground">
            Choose the perfect plan for your learning journey or institutional needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl border ${
                plan.popular 
                  ? "bg-zinc-900 text-zinc-50 border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100 shadow-xl scale-105 z-10" 
                  : "bg-card shadow-sm"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-xl font-medium mb-2">{plan.name}</h3>
                <p className={`text-sm ${plan.popular ? "text-zinc-400 dark:text-zinc-500" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
              </div>
              
              <div className="mb-8 flex items-baseline text-5xl font-extrabold">
                {plan.price}
                {plan.period && (
                  <span className={`text-xl font-medium ml-1 ${plan.popular ? "text-zinc-400 dark:text-zinc-500" : "text-muted-foreground"}`}>
                    {plan.period}
                  </span>
                )}
              </div>
              
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className={`h-5 w-5 mr-3 shrink-0 ${plan.popular ? "text-zinc-300 dark:text-zinc-700" : "text-primary"}`} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className="w-full rounded-full" 
                variant={plan.popular ? "secondary" : "outline"}
                size="lg"
              >
                {plan.buttonText}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
