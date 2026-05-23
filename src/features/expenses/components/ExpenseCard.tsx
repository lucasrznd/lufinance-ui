import { Pencil, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TableCell, TableRow } from "@/components/ui/table"
import { formatCurrency } from "@/shared/utils/currency"
import {
  EXPENSE_CATEGORY_LABELS,
  EXPENSE_TYPE_LABELS,
  type Expense,
  type ExpenseCategory,
  type ExpenseType,
} from "../types/expense.type"
import { ExpenseForm } from "./ExpenseForm"

interface ExpenseCardProps {
  expense: Expense
  onUpdate: (id: string, data: Partial<Omit<Expense, "id" | "createdAt">>) => void
  onRemove: (id: string) => void
}

export function ExpenseCard({ expense, onUpdate, onRemove }: ExpenseCardProps) {
  function handleRemove() {
    onRemove(expense.id)
    toast.success("Despesa removida.")
  }

  return (
    <TableRow>
      <TableCell className="font-medium">{expense.description}</TableCell>
      <TableCell>
        <Badge variant="secondary" className="text-xs">
          {EXPENSE_CATEGORY_LABELS[expense.category]}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge
          variant={expense.type === "fixed" ? "default" : "outline"}
          className="text-xs"
        >
          {EXPENSE_TYPE_LABELS[expense.type]}
        </Badge>
      </TableCell>
      <TableCell className="text-right font-semibold text-foreground">
        {formatCurrency(expense.amount)}
      </TableCell>
      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-1">
          <ExpenseForm
            defaultValues={expense}
            onSubmit={(data) => onUpdate(expense.id, data as { description: string; amount: number; category: ExpenseCategory; type: ExpenseType })}
            trigger={
              <Button variant="ghost" size="icon-sm" aria-label="Editar despesa">
                <Pencil className="size-3.5" />
              </Button>
            }
          />
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleRemove}
            aria-label="Remover despesa"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
}
