import { AppLayout } from "@/shared/components/layout/AppLayout"
import { ExpenseList } from "@/features/expenses/components/ExpenseList"

export function Expenses() {
  return (
    <AppLayout title="Despesas">
      <div className="space-y-6">
        <div>
          <h2 className="text-base font-semibold text-foreground">Despesas do Mês</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Registre suas despesas fixas e variáveis para acompanhar o impacto no seu orçamento.
          </p>
        </div>
        <ExpenseList />
      </div>
    </AppLayout>
  )
}
