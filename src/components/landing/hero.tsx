"use client"

import { buttonVariants } from "@/components/ui/button"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { DashboardPreview } from "@/components/landing/dashboard-preview"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-24 pb-32">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="container relative mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 mb-6"
        >
          <Sparkles className="mr-2 h-4 w-4 text-primary" />
          Introducing AI-Powered Learning
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 max-w-4xl"
        >
          The Future of Education is <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Intelligent</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-muted-foreground max-w-2xl mb-10"
        >
          A unified, AI-driven Learning Management System designed to empower students, assist teachers, and streamline administration.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link href="/sign-up" className={cn(buttonVariants({ size: "lg" }), "rounded-full h-12 px-8 text-base")}>
            Get Started for Free <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <Link href="#features" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "rounded-full h-12 px-8 text-base")}>
            Explore Features
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 w-full max-w-5xl relative"
        >
          <div className="absolute -inset-1.5 bg-gradient-to-r from-primary to-blue-600 rounded-2xl blur opacity-25 pointer-events-none" />
          <div className="relative">
            <DashboardPreview />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
