import { AppLayout } from "@/shared/components/layout/AppLayout"
import { SalaryForm } from "@/features/salary/components/SalaryForm"

export function Salary() {
  return (
    <AppLayout title="Salário">
      <div className="max-w-md space-y-6">
        <div>
          <h2 className="text-base font-semibold text-foreground">Salário Mensal</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Configure seu salário para calcular o saldo disponível.
          </p>
        </div>
        <SalaryForm />
      </div>
    </AppLayout>
  )
}
