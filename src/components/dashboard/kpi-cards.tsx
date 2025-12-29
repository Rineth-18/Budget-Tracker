'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDownCircle, ArrowUpCircle, Scale } from 'lucide-react';
import { useCurrency } from '@/context/currency-context';
import { formatCurrency } from '@/lib/utils';


interface KpiCardsProps {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}


export function KpiCards({ totalIncome, totalExpenses, balance }: KpiCardsProps) {
  const { currency } = useCurrency();

  return (
    <div className="grid gap-4 md:grid-cols-3 md:gap-8">
      <Card className="hover:shadow-md transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          <ArrowUpCircle className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totalIncome, currency)}</div>
        </CardContent>
      </Card>
      <Card className="hover:shadow-md transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <ArrowDownCircle className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totalExpenses, currency)}</div>
        </CardContent>
      </Card>
      <Card className="hover:shadow-md transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Balance</CardTitle>
          <Scale className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(balance, currency)}
          </div>
          <p className="text-xs text-muted-foreground">
            {balance >= 0 ? 'Surplus' : 'Deficit'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
