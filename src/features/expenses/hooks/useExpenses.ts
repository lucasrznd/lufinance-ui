import { useState, useCallback, useMemo } from "react"
import { expenseService } from "../services/expense.service"
import type { Expense, ExpenseCategory, ExpenseType } from "../types/expense.type"

export function useExpenses(month: number, year: number) {
  const [allExpenses, setAllExpenses] = useState<Expense[]>(() =>
    expenseService.getExpenses()
  )

  const expenses = useMemo(
    () => allExpenses.filter((e) => e.month === month && e.year === year),
    [allExpenses, month, year]
  )

  const addExpense = useCallback(
    (data: {
      description: string
      amount: number
      category: ExpenseCategory
      type: ExpenseType
    }) => {
      const expense = expenseService.addExpense({ ...data, month, year })
      setAllExpenses((prev) => [...prev, expense])
    },
    [month, year]
  )

  const updateExpense = useCallback(
    (id: string, data: Partial<Omit<Expense, "id" | "createdAt">>) => {
      const updated = expenseService.updateExpense(id, data)
      setAllExpenses(updated)
    },
    []
  )

  const removeExpense = useCallback((id: string) => {
    const updated = expenseService.removeExpense(id)
    setAllExpenses(updated)
  }, [])

  const totalFixed = useMemo(
    () =>
      expenses
        .filter((e) => e.type === "fixed")
        .reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  )

  const totalVariable = useMemo(
    () =>
      expenses
        .filter((e) => e.type === "variable")
        .reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  )

  const totalExpenses = totalFixed + totalVariable

  return {
    expenses,
    allExpenses,
    addExpense,
    updateExpense,
    removeExpense,
    totalFixed,
    totalVariable,
    totalExpenses,
  }
}
