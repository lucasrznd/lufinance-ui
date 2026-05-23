import { z } from "zod"

export const salarySchema = z.object({
  amount: z
    .string()
    .min(1, "Informe o salário")
    .transform((v) => parseFloat(v.replace(",", ".")))
    .refine((v) => !isNaN(v) && v > 0, "Salário deve ser maior que zero"),
})

export const salaryStorageSchema = z.object({
  amount: z.number().positive(),
  updatedAt: z.string(),
})

export type SalaryFormValues = z.input<typeof salarySchema>
export type SalaryFormOutput = z.output<typeof salarySchema>
