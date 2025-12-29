import React from 'react';
import { Utensils, Home, Car, Ticket, Zap, ShoppingCart, DollarSign, Scale } from 'lucide-react';
import type { ExpenseCategory } from '@/lib/types';

const categoryIcons: Record<ExpenseCategory, React.ElementType> = {
  groceries: ShoppingCart,
  rent: Home,
  entertainment: Ticket,
  transport: Car,
  utilities: Zap,
  other: DollarSign,
};

export const getCategoryIcon = (category: ExpenseCategory) => {
  return categoryIcons[category] || DollarSign;
};

export const AppLogo = () => (
    <div className="flex items-center justify-center size-8 bg-accent rounded-lg text-accent-foreground">
        <Scale className="size-5" />
    </div>
);
