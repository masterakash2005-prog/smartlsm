"use client"

import { motion } from "framer-motion"
import { BookOpen, Bot, LineChart, Shield, Users, Zap } from "lucide-react"

const features = [
  {
    name: "AI Tutor Companion",
    description: "A 24/7 personalized AI assistant that helps students understand complex topics, generates flashcards, and provides context-aware answers.",
    icon: Bot,
  },
  {
    name: "Smart Analytics",
    description: "Deep insights into student performance, predicting learning gaps before they happen with our advanced predictive models.",
    icon: LineChart,
  },
  {
    name: "Interactive Course Creation",
    description: "Teachers can easily build engaging courses with drag-and-drop modules, video integration, and AI-generated quizzes.",
    icon: BookOpen,
  },
  {
    name: "Collaborative Learning",
    description: "Real-time chat, discussion forums, and group assignments foster a vibrant community of learners.",
    icon: Users,
  },
  {
    name: "Gamified Experience",
    description: "Keep students motivated with XP points, achievement badges, learning streaks, and global leaderboards.",
    icon: Zap,
  },
  {
    name: "Enterprise-grade Security",
    description: "Role-based access control, secure file storage, and encrypted data ensure your institution's information is safe.",
    icon: Shield,
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Everything you need to teach and learn</h2>
          <p className="text-lg text-muted-foreground">
            Smart LMS combines traditional learning management with cutting-edge AI to create an unparalleled educational experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-8 border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.name}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
