import { Transaction, TransactionSchema } from './types';

// In-memory store for transactions
let transactions: Transaction[] = [
  {
    id: '1',
    type: 'income',
    amount: 3000,
    date: new Date('2024-05-01'),
    description: 'Monthly Salary',
    frequency: 'monthly',
  },
  {
    id: '2',
    type: 'expense',
    amount: 1200,
    date: new Date('2024-05-01'),
    description: 'Apartment Rent',
    category: 'rent',
    frequency: 'monthly',
  },
  {
    id: '3',
    type: 'expense',
    amount: 75.5,
    date: new Date('2024-05-05'),
    description: 'Weekly Groceries',
    category: 'groceries',
    frequency: 'weekly',
  },
  {
    id: '4',
    type: 'expense',
    amount: 45,
    date: new Date('2024-05-10'),
    description: 'Dinner with friends',
    category: 'entertainment',
    frequency: 'one-time',
  },
  {
    id: '5',
    type: 'expense',
    amount: 150,
    date: new Date('2024-05-15'),
    description: 'Electricity Bill',
    category: 'utilities',
    frequency: 'monthly',
  },
  {
    id: '6',
    type: 'expense',
    amount: 60,
    date: new Date('2024-05-20'),
    description: 'Gas for car',
    category: 'transport',
    frequency: 'weekly',
  },
];

// Simulate async data fetching
export const getTransactions = async (): Promise<Transaction[]> => {
  await new Promise(resolve => setTimeout(resolve, 50)); // Simulate network delay
  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime());
};

export const addTransaction = async (transactionData: Omit<Transaction, 'id' | 'date'> & { date: string }): Promise<Transaction> => {
  await new Promise(resolve => setTimeout(resolve, 50));
  const newTransaction: Transaction = {
    ...transactionData,
    id: Date.now().toString(),
    date: new Date(transactionData.date),
  };
  const validatedTransaction = TransactionSchema.parse(newTransaction);
  transactions.push(validatedTransaction);
  return validatedTransaction;
};

export const deleteTransaction = async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 50));
    transactions = transactions.filter(t => t.id !== id);
};


export const getSummary = (transactions: Transaction[]) => {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  
  const balance = totalIncome - totalExpenses;

  return { totalIncome, totalExpenses, balance };
}
