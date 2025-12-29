'use client';

import { TrendingUp } from 'lucide-react';
import { Pie, PieChart } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import type { Transaction } from '@/lib/types';
import { useMemo } from 'react';

interface ExpenseChartProps {
  expenses: Transaction[];
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export function ExpenseChart({ expenses }: ExpenseChartProps) {
  const { chartData, totalExpenses } = useMemo(() => {
    if (!expenses || expenses.length === 0) {
      return { chartData: [], totalExpenses: 0 };
    }

    const categoryTotals = expenses.reduce((acc, expense) => {
      if (expense.category) {
        acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      }
      return acc;
    }, {} as Record<string, number>);

    const chartData = Object.entries(categoryTotals).map(([category, total], index) => ({
      name: category,
      value: total,
      fill: `hsl(var(--chart-${(index % 5) + 1}))`,
    }));
    
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    return { chartData, totalExpenses };
  }, [expenses]);
  
  const chartConfig = useMemo(() => {
    return chartData.reduce((acc, item) => {
      acc[item.name] = { label: item.name.charAt(0).toUpperCase() + item.name.slice(1) };
      return acc;
    }, {} as any)
  }, [chartData]);

  if (expenses.length === 0) {
    return (
       <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
            <CardDescription>Your spending by category.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex items-center justify-center">
             <p className="text-muted-foreground">No expense data available.</p>
          </CardContent>
       </Card>
    )
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Expense Breakdown</CardTitle>
        <CardDescription>Showing your spending by category for the current period.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="name" />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={5}
            />
             <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 font-medium leading-none">
          Total spent this period: {formatCurrency(totalExpenses)}
          <TrendingUp className="h-4 w-4" />
        </div>
      </CardFooter>
    </Card>
  );
}
