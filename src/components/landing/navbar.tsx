"use client"

import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { BrainCircuit } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <BrainCircuit className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">Smart LMS</span>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
          <Link href="#solutions" className="text-muted-foreground hover:text-foreground transition-colors">Solutions</Link>
          <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
          <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">About Us</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/sign-in" className="text-sm font-medium hidden sm:block hover:underline">
            Log in
          </Link>
          <Link href="/sign-up" className={cn(buttonVariants(), "rounded-full")}>
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  )
}
