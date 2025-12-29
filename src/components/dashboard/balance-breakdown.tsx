'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCurrency } from '@/context/currency-context';
import { formatCurrency } from '@/lib/utils';
import { getSummary } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';

type Period = 'weekly' | 'bi-monthly' | 'monthly';

const filterTransactionsByPeriod = (transactions: Transaction[], period: Period): Transaction[] => {
  const now = new Date();
  switch (period) {
    case 'weekly': {
      const start = startOfWeek(now, { weekStartsOn: 1 });
      const end = endOfWeek(now, { weekStartsOn: 1 });
      return transactions.filter(t => t.date >= start && t.date <= end);
    }
    case 'bi-monthly': {
        const start = subDays(now, 15);
        return transactions.filter(t => t.date >= start && t.date <= now);
    }
    case 'monthly': {
      const start = startOfMonth(now);
      const end = endOfMonth(now);
      return transactions.filter(t => t.date >= start && t.date <= end);
    }
    default:
      return transactions;
  }
};

const BreakdownDisplay = ({ transactions, period }: { transactions: Transaction[], period: Period }) => {
    const { currency } = useCurrency();
    const filteredTransactions = filterTransactionsByPeriod(transactions, period);
    const { totalIncome, totalExpenses, balance } = getSummary(filteredTransactions);

    return (
        <div className="grid grid-cols-3 gap-4 text-center">
            <div>
                <p className="text-sm text-muted-foreground">Income</p>
                <p className="text-lg font-bold text-green-500">{formatCurrency(totalIncome, currency)}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Expenses</p>
                <p className="text-lg font-bold text-red-500">{formatCurrency(totalExpenses, currency)}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Balance</p>
                <p className={`text-lg font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>{formatCurrency(balance, currency)}</p>
            </div>
        </div>
    );
};


export default function BalanceBreakdown({ transactions }: { transactions: Transaction[] }) {
    const [period, setPeriod] = useState<Period>('monthly');

    return (
        <Card>
            <CardHeader>
                <CardTitle>Balance Breakdown</CardTitle>
                <CardDescription>Your financial summary by period.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue={period} onValueChange={(value) => setPeriod(value as Period)} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="weekly">Weekly</TabsTrigger>
                        <TabsTrigger value="bi-monthly">Bi-Monthly</TabsTrigger>
                        <TabsTrigger value="monthly">Monthly</TabsTrigger>
                    </TabsList>
                    <TabsContent value="weekly">
                        <BreakdownDisplay transactions={transactions} period="weekly" />
                    </TabsContent>
                    <TabsContent value="bi-monthly">
                        <BreakdownDisplay transactions={transactions} period="bi-monthly" />
                    </TabsContent>
                    <TabsContent value="monthly">
                        <BreakdownDisplay transactions={transactions} period="monthly" />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
