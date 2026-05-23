import { storageService, STORAGE_KEYS } from "@/shared/storage/storage.service"
import { reserveStorageSchema } from "../schemas/reserve.schema"
import type { Reserve, ReserveType } from "../types/reserve.type"

function getReserves(): Reserve[] {
  return storageService.get(STORAGE_KEYS.RESERVES, reserveStorageSchema, [])
}

function saveReserves(reserves: Reserve[]): void {
  storageService.set(STORAGE_KEYS.RESERVES, reserves)
}

function addReserve(data: {
  name: string
  amount: number
  type: ReserveType
}): Reserve {
  const reserves = getReserves()
  const reserve: Reserve = {
    id: crypto.randomUUID(),
    ...data,
    includeInBudget: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  saveReserves([...reserves, reserve])
  return reserve
}

function updateReserve(id: string, data: Partial<Omit<Reserve, "id" | "createdAt">>): Reserve[] {
  const reserves = getReserves().map((r) =>
    r.id === id ? { ...r, ...data, updatedAt: new Date().toISOString() } : r
  )
  saveReserves(reserves)
  return reserves
}

function removeReserve(id: string): Reserve[] {
  const reserves = getReserves().filter((r) => r.id !== id)
  saveReserves(reserves)
  return reserves
}

export const reserveService = {
  getReserves,
  addReserve,
  updateReserve,
  removeReserve,
}
