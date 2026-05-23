import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Pencil, Wallet } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/shared/utils/currency"
import {
  salarySchema,
  type SalaryFormOutput,
  type SalaryFormValues,
} from "../schemas/salary.schema"
import { useSalary } from "../hooks/useSalary"
import { useState } from "react"

export function SalaryForm() {
  const { salary, saveSalary } = useSalary()
  const [open, setOpen] = useState(false)

  const form = useForm<SalaryFormValues, unknown, SalaryFormOutput>({
    resolver: zodResolver(salarySchema),
    defaultValues: { amount: salary ? String(salary.amount) : "" },
  })

  function onSubmit(data: SalaryFormOutput) {
    saveSalary(data.amount)
    toast.success("Salário atualizado com sucesso!")
    setOpen(false)
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Wallet className="size-4 text-emerald-500" />
          Salário Mensal
        </CardTitle>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Editar salário">
              <Pencil className="size-3.5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>
                {salary ? "Editar salário" : "Cadastrar salário"}
              </DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Valor mensal (R$)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ex: 5000"
                          inputMode="decimal"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">
                  Salvar
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {salary ? (
          <p className="text-2xl font-semibold text-emerald-500">
            {formatCurrency(salary.amount)}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Nenhum salário cadastrado.{" "}
            <button
              className="text-emerald-500 underline-offset-4 hover:underline"
              onClick={() => setOpen(true)}
            >
              Cadastrar agora
            </button>
          </p>
        )}
      </CardContent>
    </Card>
  )
}
