import { z } from "zod"

export const expenseFormSchema = z.object({
  description: z.string().min(1, "Descrição é obrigatória").max(80),
  amount: z
    .string()
    .min(1, "Informe o valor")
    .transform((v) => parseFloat(v.replace(",", ".")))
    .refine((v) => !isNaN(v) && v > 0, "Valor deve ser maior que zero"),
  category: z.enum([
    "housing",
    "food",
    "transport",
    "health",
    "education",
    "entertainment",
    "clothing",
    "other",
  ]),
  type: z.enum(["fixed", "variable"]),
})

export const expenseStorageSchema = z.array(
  z.object({
    id: z.string(),
    description: z.string(),
    amount: z.number().positive(),
    category: z.enum([
      "housing",
      "food",
      "transport",
      "health",
      "education",
      "entertainment",
      "clothing",
      "other",
    ]),
    type: z.enum(["fixed", "variable"]),
    month: z.number().min(1).max(12),
    year: z.number().min(2000),
    createdAt: z.string(),
    updatedAt: z.string(),
  })
)

export type ExpenseFormValues = z.input<typeof expenseFormSchema>
export type ExpenseFormOutput = z.output<typeof expenseFormSchema>
