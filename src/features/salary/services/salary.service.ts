import { storageService, STORAGE_KEYS } from "@/shared/storage/storage.service"
import { salaryStorageSchema } from "../schemas/salary.schema"
import type { Salary } from "../types/salary.type"

function getSalary(): Salary | null {
  return storageService.get(
    STORAGE_KEYS.SALARY,
    salaryStorageSchema,
    null as unknown as Salary
  )
}

function saveSalary(amount: number): Salary {
  const salary: Salary = { amount, updatedAt: new Date().toISOString() }
  storageService.set(STORAGE_KEYS.SALARY, salary)
  return salary
}

function removeSalary(): void {
  storageService.remove(STORAGE_KEYS.SALARY)
}

export const salaryService = { getSalary, saveSalary, removeSalary }
