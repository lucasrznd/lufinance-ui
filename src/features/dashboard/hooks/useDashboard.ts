import { useMemo } from "react"
import { format, subMonths } from "date-fns"
import { ptBR } from "date-fns/locale"
import { useSalary } from "@/features/salary/hooks/useSalary"
import { useReserves } from "@/features/reserves/hooks/useReserves"
import { useExpenses } from "@/features/expenses/hooks/useExpenses"
import { expenseService } from "@/features/expenses/services/expense.service"
import { EXPENSE_CATEGORY_LABELS } from "@/features/expenses/types/expense.type"
import type { BudgetSummary, CategoryChartData, MonthlyChartData } from "../types/dashboard.type"

const CATEGORY_COLORS = [
  "#10b981", "#3b82f6", "#f59e0b", "#ef4444",
  "#8b5cf6", "#ec4899", "#14b8a6", "#6b7280",
]

export function useDashboard(month: number, year: number) {
  const { salary } = useSalary()
  const { reserves, totalIncluded } = useReserves()
  const { expenses, totalExpenses } = useExpenses(month, year)

  const summary: BudgetSummary = useMemo(() => {
    const salaryAmount = salary?.amount ?? 0
    const availableBalance = salaryAmount + totalIncluded - totalExpenses
    const expenseRatio = salaryAmount > 0 ? (totalExpenses / (salaryAmount + totalIncluded)) * 100 : 0

    return {
      salary: salaryAmount,
      totalReservesIncluded: totalIncluded,
      totalExpenses,
      availableBalance,
      expenseRatio: Math.min(expenseRatio, 100),
    }
  }, [salary, totalIncluded, totalExpenses])

  const categoryChartData: CategoryChartData[] = useMemo(() => {
    const grouped = expenses.reduce<Record<string, number>>((acc, e) => {
      acc[e.category] = (acc[e.category] ?? 0) + e.amount
      return acc
    }, {})

    return Object.entries(grouped).map(([cat, value], i) => ({
      name: EXPENSE_CATEGORY_LABELS[cat as keyof typeof EXPENSE_CATEGORY_LABELS] ?? cat,
      value,
      fill: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
    }))
  }, [expenses])

  const monthlyChartData: MonthlyChartData[] = useMemo(() => {
    const salaryAmount = salary?.amount ?? 0

    return Array.from({ length: 6 }, (_, i) => {
      const date = subMonths(new Date(year, month - 1, 1), 5 - i)
      const m = date.getMonth() + 1
      const y = date.getFullYear()
      const monthExpenses = expenseService
        .getExpensesByMonth(m, y)
        .reduce((sum, e) => sum + e.amount, 0)

      return {
        month: format(date, "MMM", { locale: ptBR }),
        despesas: monthExpenses,
        disponivel: Math.max(salaryAmount - monthExpenses, 0),
      }
    })
  }, [salary, month, year])

  return { summary, categoryChartData, monthlyChartData, reserves }
}
