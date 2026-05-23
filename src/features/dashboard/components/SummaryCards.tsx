import { Wallet, PiggyBank, Receipt, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/shared/utils/currency"
import type { BudgetSummary } from "../types/dashboard.type"
import { cn } from "@/lib/utils"

interface SummaryCardsProps {
  summary: BudgetSummary
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      title: "Salário",
      value: summary.salary,
      icon: Wallet,
      color: "text-blue-400",
      description: "Renda mensal",
    },
    {
      title: "Reservas (incluídas)",
      value: summary.totalReservesIncluded,
      icon: PiggyBank,
      color: "text-purple-400",
      description: "Consideradas no orçamento",
    },
    {
      title: "Despesas",
      value: summary.totalExpenses,
      icon: Receipt,
      color: "text-red-400",
      description: "Total do mês",
    },
    {
      title: "Disponível",
      value: summary.availableBalance,
      icon: TrendingUp,
      color: summary.availableBalance >= 0 ? "text-emerald-500" : "text-red-500",
      description: "Saldo livre",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ title, value, icon: Icon, color, description }) => (
        <Card key={title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {title}
            </CardTitle>
            <Icon className={cn("size-4", color)} />
          </CardHeader>
          <CardContent>
            <p className={cn("text-2xl font-bold", color)}>
              {formatCurrency(value)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
