export type ExpenseCategory =
  | "housing"
  | "food"
  | "transport"
  | "health"
  | "education"
  | "entertainment"
  | "clothing"
  | "other"

export type ExpenseType = "fixed" | "variable"

export interface Expense {
  id: string
  description: string
  amount: number
  category: ExpenseCategory
  type: ExpenseType
  month: number
  year: number
  createdAt: string
  updatedAt: string
}

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  housing: "Moradia",
  food: "Alimentação",
  transport: "Transporte",
  health: "Saúde",
  education: "Educação",
  entertainment: "Lazer",
  clothing: "Vestuário",
  other: "Outros",
}

export const EXPENSE_TYPE_LABELS: Record<ExpenseType, string> = {
  fixed: "Fixo",
  variable: "Variável",
}
