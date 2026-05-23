import { AppLayout } from "@/shared/components/layout/AppLayout"
import { ReserveList } from "@/features/reserves/components/ReserveList"

export function Reserves() {
  return (
    <AppLayout title="Reservas">
      <div className="space-y-6">
        <div>
          <h2 className="text-base font-semibold text-foreground">Minhas Reservas</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Gerencie suas poupanças e investimentos. Ative o toggle para incluí-los no cálculo do orçamento.
          </p>
        </div>
        <ReserveList />
      </div>
    </AppLayout>
  )
}
