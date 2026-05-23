import { useState, useCallback } from "react"
import { salaryService } from "../services/salary.service"
import type { Salary } from "../types/salary.type"

export function useSalary() {
  const [salary, setSalary] = useState<Salary | null>(() =>
    salaryService.getSalary()
  )

  const saveSalary = useCallback((amount: number) => {
    const updated = salaryService.saveSalary(amount)
    setSalary(updated)
  }, [])

  const removeSalary = useCallback(() => {
    salaryService.removeSalary()
    setSalary(null)
  }, [])

  return { salary, saveSalary, removeSalary }
}
