export type ReserveType = "savings" | "investment" | "emergency"

export interface Reserve {
  id: string
  name: string
  amount: number
  type: ReserveType
  includeInBudget: boolean
  createdAt: string
  updatedAt: string
}

export const RESERVE_TYPE_LABELS: Record<ReserveType, string> = {
  savings: "Poupança",
  investment: "Investimento",
  emergency: "Emergência",
}
