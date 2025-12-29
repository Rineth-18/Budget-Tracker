'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getCategoryIcon } from '@/components/icons';
import type { Transaction } from '@/lib/types';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { addTransactionAction, deleteTransactionAction } from '@/app/actions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useCurrency } from '@/context/currency-context';
import { formatCurrency } from '@/lib/utils';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const DeleteButton = ({ id }: { id: string }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();
  
  const handleDelete = async () => {
    setIsDeleting(true);
    const result = await deleteTransactionAction(id);
    if (result.success) {
      toast({ title: "Success", description: result.message });
    } else {
      toast({ variant: "destructive", title: "Error", description: result.message });
    }
    // No need to set isDeleting to false if the component is unmounted after deletion
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
            <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this transaction.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};


export function TransactionsTable({ transactions }: { transactions: Transaction[] }) {
  const { currency } = useCurrency();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>A list of your recent income and expenses.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead className="hidden sm:table-cell">Type</TableHead>
                  <TableHead className="hidden sm:table-cell">Category</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.length > 0 ? (
                  transactions.map(t => {
                    const CategoryIcon = t.category ? getCategoryIcon(t.category) : null;
                    return (
                      <TableRow key={t.id}>
                        <TableCell>
                          <div className="font-medium">{t.description}</div>
                          <div className="text-sm text-muted-foreground md:hidden">
                            {format(t.date, 'MMM d, yyyy')}
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Badge
                            className="text-xs"
                            variant={t.type === 'income' ? 'default' : 'secondary'}
                            style={
                              t.type === 'income'
                                ? { backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }
                                : {}
                            }
                          >
                            {t.type}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          {t.category && CategoryIcon && (
                            <div className="flex items-center gap-2">
                               <CategoryIcon className="h-4 w-4 text-muted-foreground" />
                               <span className="capitalize">{t.category}</span>
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {format(t.date, 'MMM d, yyyy')}
                        </TableCell>
                        <TableCell
                          className={`text-right font-medium ${
                            t.type === 'income' ? 'text-green-600' : 'text-foreground'
                          }`}
                        >
                          {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount, currency)}
                        </TableCell>
                         <TableCell className="text-right">
                           <DeleteButton id={t.id} />
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No transactions yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  );
}
