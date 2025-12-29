'use client';

import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/icons';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { TransactionForm } from './transaction-form';
import { useState, useEffect } from 'react';
import { CurrencySelector } from './currency-selector';

export function AppHeader() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
       <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 z-10">
        <div className="flex items-center gap-2">
            <AppLogo />
            <h1 className="text-lg md:text-xl font-bold text-foreground/90">Rineth Budget Tracker</h1>
        </div>
      </header>
    )
  }


  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6 z-10">
      <div className="flex items-center gap-2">
        <AppLogo />
        <h1 className="text-lg md:text-xl font-bold text-foreground/90">Rineth Budget Tracker</h1>
      </div>
      <div className="ml-auto flex items-center gap-2 md:gap-4">
        <CurrencySelector />
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button size="sm" className="gap-1">
              <PlusCircle className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Transaction
              </span>
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Add a New Transaction</SheetTitle>
              <SheetDescription>
                Enter the details of your income or expense.
              </SheetDescription>
            </SheetHeader>
            <TransactionForm setSheetOpen={setSheetOpen} />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
