import { storageService, STORAGE_KEYS } from "@/shared/storage/storage.service"
import { expenseStorageSchema } from "../schemas/expense.schema"
import type { Expense, ExpenseCategory, ExpenseType } from "../types/expense.type"

function getExpenses(): Expense[] {
  return storageService.get(STORAGE_KEYS.EXPENSES, expenseStorageSchema, [])
}

function saveExpenses(expenses: Expense[]): void {
  storageService.set(STORAGE_KEYS.EXPENSES, expenses)
}

function getExpensesByMonth(month: number, year: number): Expense[] {
  return getExpenses().filter((e) => e.month === month && e.year === year)
}

function addExpense(data: {
  description: string
  amount: number
  category: ExpenseCategory
  type: ExpenseType
  month: number
  year: number
}): Expense {
  const expenses = getExpenses()
  const expense: Expense = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  saveExpenses([...expenses, expense])
  return expense
}

function updateExpense(
  id: string,
  data: Partial<Omit<Expense, "id" | "createdAt">>
): Expense[] {
  const expenses = getExpenses().map((e) =>
    e.id === id ? { ...e, ...data, updatedAt: new Date().toISOString() } : e
  )
  saveExpenses(expenses)
  return expenses
}

function removeExpense(id: string): Expense[] {
  const expenses = getExpenses().filter((e) => e.id !== id)
  saveExpenses(expenses)
  return expenses
}

export const expenseService = {
  getExpenses,
  getExpensesByMonth,
  addExpense,
  updateExpense,
  removeExpense,
}
