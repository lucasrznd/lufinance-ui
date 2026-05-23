import React, { createContext, useContext, useState } from "react"

interface MonthContextValue {
  month: number
  year: number
  setMonth: (month: number) => void
  setYear: (year: number) => void
}

const MonthContext = createContext<MonthContextValue | null>(null)

export function MonthProvider({ children }: { children: React.ReactNode }) {
  const now = new Date()
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [year, setYear] = useState(now.getFullYear())

  return (
    <MonthContext.Provider value={{ month, year, setMonth, setYear }}>
      {children}
    </MonthContext.Provider>
  )
}

export function useMonth() {
  const ctx = useContext(MonthContext)
  if (!ctx) throw new Error("useMonth must be used within MonthProvider")
  return ctx
}
