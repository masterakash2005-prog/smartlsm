"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  BookOpen, 
  BrainCircuit, 
  Compass,
  LayoutDashboard, 
  Settings, 
  Users, 
  GraduationCap,
  Calendar,
  MessageSquare
} from "lucide-react"

const studentNavItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/search", label: "Browse Courses", icon: Compass },
  { href: "/dashboard/courses", label: "My Courses", icon: BookOpen },
  { href: "/dashboard/ai-tutor", label: "AI Tutor", icon: BrainCircuit },
  { href: "/dashboard/schedule", label: "Schedule", icon: Calendar },
  { href: "/dashboard/messages", label: "Messages", icon: MessageSquare },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

const teacherNavItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/teacher/courses", label: "My Courses", icon: BookOpen },
  { href: "/dashboard/teacher/analytics", label: "Analytics", icon: Users },
  { href: "/dashboard/messages", label: "Messages", icon: MessageSquare },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

interface DashboardSidebarProps {
  role?: string;
  points?: number;
  onNavigate?: () => void;
}

export function DashboardSidebar({
  role = "STUDENT",
  points = 0,
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname()
  
  const navItems = role === "TEACHER" || role === "ADMIN" ? teacherNavItems : studentNavItems

  const level = Math.floor(points / 100) + 1;

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <BrainCircuit className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold tracking-tight">Smart LMS</span>
        </Link>
      </div>
      
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid gap-1 px-4">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname === item.href || pathname.startsWith(`${item.href}/`)
            
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive 
                    ? "bg-secondary text-secondary-foreground" 
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
      
      <div className="border-t p-4">
        <div className="flex items-center gap-3 rounded-md px-3 py-2">
          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
            <GraduationCap className="h-4 w-4 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none">{role === "TEACHER" ? "Teacher Account" : "Student Account"}</span>
            <span className="text-xs text-muted-foreground mt-1">Level {level} • {points} XP</span>
          </div>
        </div>
      </div>
    </div>
  )
}
