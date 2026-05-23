import { Pencil, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { formatCurrency } from "@/shared/utils/currency"
import { RESERVE_TYPE_LABELS, type Reserve } from "../types/reserve.type"
import { ReserveForm } from "./ReserveForm"

interface ReserveCardProps {
  reserve: Reserve
  onToggle: (id: string) => void
  onUpdate: (id: string, data: Partial<Omit<Reserve, "id" | "createdAt">>) => void
  onRemove: (id: string) => void
}

export function ReserveCard({ reserve, onToggle, onUpdate, onRemove }: ReserveCardProps) {
  function handleRemove() {
    onRemove(reserve.id)
    toast.success("Reserva removida.")
  }

  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-4 py-4">
        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-medium text-foreground">{reserve.name}</span>
            <Badge variant="secondary" className="text-xs">
              {RESERVE_TYPE_LABELS[reserve.type]}
            </Badge>
          </div>
          <span className="text-lg font-semibold text-emerald-500">
            {formatCurrency(reserve.amount)}
          </span>
          <div className="flex items-center gap-2 pt-1">
            <Switch
              id={`include-${reserve.id}`}
              checked={reserve.includeInBudget}
              onCheckedChange={() => onToggle(reserve.id)}
            />
            <Label htmlFor={`include-${reserve.id}`} className="cursor-pointer text-xs text-muted-foreground">
              Incluir no orçamento
            </Label>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <ReserveForm
            defaultValues={reserve}
            onSubmit={(data) => onUpdate(reserve.id, data)}
            trigger={
              <Button variant="ghost" size="icon-sm" aria-label="Editar reserva">
                <Pencil className="size-3.5" />
              </Button>
            }
          />
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleRemove}
            aria-label="Remover reserva"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
