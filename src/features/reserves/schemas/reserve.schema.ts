import { z } from "zod"

export const reserveFormSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório").max(50),
  amount: z
    .string()
    .min(1, "Informe o valor")
    .transform((v) => parseFloat(v.replace(",", ".")))
    .refine((v) => !isNaN(v) && v > 0, "Valor deve ser maior que zero"),
  type: z.enum(["savings", "investment", "emergency"]),
})

export const reserveStorageSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    amount: z.number().positive(),
    type: z.enum(["savings", "investment", "emergency"]),
    includeInBudget: z.boolean(),
    createdAt: z.string(),
    updatedAt: z.string(),
  })
)

export type ReserveFormValues = z.input<typeof reserveFormSchema>
export type ReserveFormOutput = z.output<typeof reserveFormSchema>
