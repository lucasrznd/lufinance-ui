import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/shared/utils/currency"
import { cn } from "@/lib/utils"
import type { BudgetSummary } from "../types/dashboard.type"

interface BudgetProgressProps {
  summary: BudgetSummary
}

export function BudgetProgress({ summary }: BudgetProgressProps) {
  const { expenseRatio, totalExpenses, salary, totalReservesIncluded } = summary
  const total = salary + totalReservesIncluded

  const color =
    expenseRatio < 60
      ? "bg-emerald-500"
      : expenseRatio < 85
      ? "bg-amber-500"
      : "bg-red-500"

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Uso do Orçamento
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-end justify-between">
          <span className="text-2xl font-bold text-foreground">
            {expenseRatio.toFixed(1)}%
          </span>
          <span className="text-xs text-muted-foreground">
            {formatCurrency(totalExpenses)} de {formatCurrency(total)}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
          <div
            className={cn("h-full rounded-full transition-all duration-500", color)}
            style={{ width: `${expenseRatio}%` }}
            role="progressbar"
            aria-valuenow={expenseRatio}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {expenseRatio < 60
            ? "Ótimo controle financeiro!"
            : expenseRatio < 85
            ? "Atenção: gastos acima de 60%"
            : "Alerta: gastos críticos!"}
        </p>
      </CardContent>
    </Card>
  )
}
