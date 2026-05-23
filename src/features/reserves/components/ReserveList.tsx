import { PiggyBank } from "lucide-react"
import { formatCurrency } from "@/shared/utils/currency"
import { ReserveCard } from "./ReserveCard"
import { ReserveForm } from "./ReserveForm"
import { useReserves } from "../hooks/useReserves"

export function ReserveList() {
  const { reserves, addReserve, updateReserve, removeReserve, toggleInclude, totalIncluded } =
    useReserves()

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Suas Reservas</h2>
          {reserves.length > 0 && (
            <p className="text-xs text-muted-foreground">
              Total no orçamento:{" "}
              <span className="text-emerald-500 font-medium">
                {formatCurrency(totalIncluded)}
              </span>
            </p>
          )}
        </div>
        <ReserveForm onSubmit={addReserve} />
      </div>

      {reserves.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16 text-center">
          <PiggyBank className="size-10 text-muted-foreground/40 mb-3" />
          <p className="text-sm text-muted-foreground">Nenhuma reserva cadastrada.</p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Adicione suas poupanças, investimentos ou fundo de emergência.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {reserves.map((reserve) => (
            <ReserveCard
              key={reserve.id}
              reserve={reserve}
              onToggle={toggleInclude}
              onUpdate={updateReserve}
              onRemove={removeReserve}
            />
          ))}
        </div>
      )}
    </div>
  )
}
