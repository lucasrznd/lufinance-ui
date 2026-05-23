import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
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
  reserveFormSchema,
  type ReserveFormOutput,
  type ReserveFormValues,
} from '../schemas/reserve.schema';
import type { Reserve } from '../types/reserve.type';

interface ReserveFormProps {
  onSubmit: (data: ReserveFormOutput) => void;
  defaultValues?: Reserve;
  trigger?: ReactNode;
}

export function ReserveForm({
  onSubmit,
  defaultValues,
  trigger,
}: ReserveFormProps) {
  const [open, setOpen] = useState(false);

  const form = useForm<ReserveFormValues, unknown, ReserveFormOutput>({
    resolver: zodResolver(reserveFormSchema),
    defaultValues: {
      name: defaultValues?.name ?? '',
      amount: defaultValues?.amount ? String(defaultValues.amount) : '',
      type: defaultValues?.type ?? 'savings',
    },
  });

  useEffect(() => {
    form.reset({
      name: defaultValues?.name ?? '',
      amount: defaultValues ? String(defaultValues.amount) : '',
      type: defaultValues?.type ?? 'savings',
    });
  }, [defaultValues, form]);

  function handleSubmit(data: ReserveFormOutput) {
    onSubmit(data);
    toast.success(
      defaultValues ? 'Reserva atualizada!' : 'Reserva adicionada!',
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
            Nova Reserva
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className='sm:max-w-sm'>
        <DialogHeader>
          <DialogTitle>
            {defaultValues ? 'Editar reserva' : 'Nova reserva'}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className='space-y-4'
          >
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input placeholder='Ex: Caixinha do Nubank' {...field} />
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
                      placeholder='Ex: 10000'
                      inputMode='decimal'
                      {...field}
                    />
                  </FormControl>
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
                      <SelectItem value='savings'>Poupança</SelectItem>
                      <SelectItem value='investment'>Investimento</SelectItem>
                      <SelectItem value='emergency'>Emergência</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type='submit' className='w-full'>
              {defaultValues ? 'Atualizar' : 'Adicionar'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
