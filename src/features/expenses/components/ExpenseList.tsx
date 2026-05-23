import { Receipt } from "lucide-react"
import { formatCurrency } from "@/shared/utils/currency"
import { useMonth } from "@/shared/context/MonthContext"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { ExpenseCard } from "./ExpenseCard"
import { ExpenseForm } from "./ExpenseForm"
import { useExpenses } from "../hooks/useExpenses"
import type { ExpenseCategory, ExpenseType } from "../types/expense.type"

export function ExpenseList() {
  const { month, year } = useMonth()
  const {
    expenses,
    addExpense,
    updateExpense,
    removeExpense,
    totalFixed,
    totalVariable,
    totalExpenses,
  } = useExpenses(month, year)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Despesas do Mês</h2>
          {expenses.length > 0 && (
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-muted-foreground">
                Fixas:{" "}
                <span className="text-foreground font-medium">
                  {formatCurrency(totalFixed)}
                </span>
              </span>
              <span className="text-xs text-muted-foreground">
                Variáveis:{" "}
                <span className="text-foreground font-medium">
                  {formatCurrency(totalVariable)}
                </span>
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          {expenses.length > 0 && (
            <span className="text-sm font-semibold text-red-400">
              {formatCurrency(totalExpenses)}
            </span>
          )}
          <ExpenseForm onSubmit={addExpense} />
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16 text-center">
          <Receipt className="size-10 text-muted-foreground/40 mb-3" />
          <p className="text-sm text-muted-foreground">Nenhuma despesa registrada.</p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Adicione suas despesas fixas e variáveis deste mês.
          </p>
        </div>
      ) : (
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Descrição</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense) => (
                <ExpenseCard
                  key={expense.id}
                  expense={expense}
                  onUpdate={updateExpense}
                  onRemove={removeExpense}
                />
              ))}
            </TableBody>
          </Table>
          <Separator />
          <div className="flex items-center justify-between px-4 py-3 bg-muted/30">
            <span className="text-sm text-muted-foreground">Total</span>
            <span className="text-base font-semibold text-red-400">
              {formatCurrency(totalExpenses)}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
