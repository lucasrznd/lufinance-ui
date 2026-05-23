import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  expenseFormSchema,
  type ExpenseFormOutput,
  type ExpenseFormValues,
} from '../schemas/expense.schema';
import type {
  Expense,
  ExpenseCategory,
  ExpenseType,
} from '../types/expense.type';

interface ExpenseFormProps {
  onSubmit: (data: {
    description: string;
    amount: number;
    category: ExpenseCategory;
    type: ExpenseType;
  }) => void;
  defaultValues?: Expense;
  trigger?: React.ReactNode;
}

export function ExpenseForm({
  onSubmit,
  defaultValues,
  trigger,
}: ExpenseFormProps) {
  const [open, setOpen] = useState(false);

  const form = useForm<ExpenseFormValues, unknown, ExpenseFormOutput>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: {
      description: defaultValues?.description ?? '',
      amount: defaultValues ? String(defaultValues.amount) : '',
      category: defaultValues?.category ?? 'other',
      type: defaultValues?.type ?? 'variable',
    },
  });

  function handleSubmit(data: ExpenseFormOutput) {
    onSubmit(data);
    toast.success(
      defaultValues ? 'Despesa atualizada!' : 'Despesa adicionada!',
    );
    setOpen(false);
    form.reset();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button size='sm'>
            <Plus className='size-4' />
            Nova Despesa
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className='sm:max-w-sm'>
        <DialogHeader>
          <DialogTitle>
            {defaultValues ? 'Editar despesa' : 'Nova despesa'}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className='space-y-4'
          >
            <FormField
              control={form.control}
              name='description'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição</FormLabel>
                  <FormControl>
                    <Input placeholder='Ex: Aluguel' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='amount'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Valor (R$)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Ex: 1500'
                      inputMode='decimal'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className='grid grid-cols-2 gap-3'>
              <FormField
                control={form.control}
                name='category'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoria</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder='Selecione' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value='housing'>Moradia</SelectItem>
                        <SelectItem value='food'>Alimentação</SelectItem>
                        <SelectItem value='transport'>Transporte</SelectItem>
                        <SelectItem value='health'>Saúde</SelectItem>
                        <SelectItem value='education'>Educação</SelectItem>
                        <SelectItem value='entertainment'>Lazer</SelectItem>
                        <SelectItem value='clothing'>Vestuário</SelectItem>
                        <SelectItem value='other'>Outros</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='type'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder='Selecione' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value='fixed'>Fixo</SelectItem>
                        <SelectItem value='variable'>Variável</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type='submit' className='w-full'>
              {defaultValues ? 'Atualizar' : 'Adicionar'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
