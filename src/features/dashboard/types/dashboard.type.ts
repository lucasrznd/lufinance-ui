export interface BudgetSummary {
  salary: number
  totalReservesIncluded: number
  totalExpenses: number
  availableBalance: number
  expenseRatio: number
}

export interface CategoryChartData {
  name: string
  value: number
  fill: string
}

export interface MonthlyChartData {
  month: string
  despesas: number
  disponivel: number
}
