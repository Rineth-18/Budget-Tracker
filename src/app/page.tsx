import { getTransactions, getSummary } from '@/lib/data';
import { AppHeader } from '@/components/dashboard/header';
import { KpiCards } from '@/components/dashboard/kpi-cards';
import { TransactionsTable } from '@/components/dashboard/transactions-table';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import AiPrediction from '@/components/dashboard/ai-prediction';
import type { Transaction } from '@/lib/types';
import BalanceBreakdown from '@/components/dashboard/balance-breakdown';

export default async function Home() {
  const transactions: Transaction[] = await getTransactions();
  const { totalIncome, totalExpenses, balance } = getSummary(transactions);
  const expenses = transactions.filter(t => t.type === 'expense');

  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 sm:p-6 md:gap-8 md:p-8">
        <KpiCards
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          balance={balance}
        />
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2 flex flex-col gap-4 md:gap-8">
             <BalanceBreakdown transactions={transactions} />
             <TransactionsTable transactions={transactions} />
          </div>
          <div className="flex flex-col gap-4 md:gap-8">
             <ExpenseChart expenses={expenses} />
             <AiPrediction transactions={transactions} />
          </div>
        </div>
      </main>
    </div>
  );
}
