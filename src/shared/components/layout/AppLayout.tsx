import React from "react"
import { Sidebar } from "./Sidebar"
import { Header } from "./Header"
import { useSidebar } from "@/shared/context/SidebarContext"
import { cn } from "@/lib/utils"

interface AppLayoutProps {
  title: string
  children: React.ReactNode
}

export function AppLayout({ title, children }: AppLayoutProps) {
  const { collapsed } = useSidebar()

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <div
        className={cn(
          "hidden shrink-0 md:flex transition-all duration-200",
          collapsed ? "w-16" : "w-60"
        )}
      >
        <Sidebar />
      </div>

      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        <Header title={title} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
