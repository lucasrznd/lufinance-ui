import { useState, useCallback } from "react"
import { reserveService } from "../services/reserve.service"
import type { Reserve, ReserveType } from "../types/reserve.type"

export function useReserves() {
  const [reserves, setReserves] = useState<Reserve[]>(() =>
    reserveService.getReserves()
  )

  const addReserve = useCallback(
    (data: { name: string; amount: number; type: ReserveType }) => {
      const reserve = reserveService.addReserve(data)
      setReserves((prev) => [...prev, reserve])
    },
    []
  )

  const updateReserve = useCallback(
    (id: string, data: Partial<Omit<Reserve, "id" | "createdAt">>) => {
      const updated = reserveService.updateReserve(id, data)
      setReserves(updated)
    },
    []
  )

  const removeReserve = useCallback((id: string) => {
    const updated = reserveService.removeReserve(id)
    setReserves(updated)
  }, [])

  const toggleInclude = useCallback((id: string) => {
    const reserve = reserveService.getReserves().find((r) => r.id === id)
    if (!reserve) return
    const updated = reserveService.updateReserve(id, {
      includeInBudget: !reserve.includeInBudget,
    })
    setReserves(updated)
  }, [])

  const totalIncluded = reserves
    .filter((r) => r.includeInBudget)
    .reduce((sum, r) => sum + r.amount, 0)

  return { reserves, addReserve, updateReserve, removeReserve, toggleInclude, totalIncluded }
}
