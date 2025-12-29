'use client';

import { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { predictExpensesAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { PredictFutureExpensesOutput } from '@/ai/flows/predict-future-expenses';
import type { Transaction } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface AiPredictionProps {
  transactions: Transaction[];
}

export default function AiPrediction({ transactions }: AiPredictionProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<PredictFutureExpensesOutput | null>(null);
  const { toast } = useToast();

  const handlePrediction = async () => {
    setIsLoading(true);
    setPrediction(null);
    
    if (transactions.filter(t => t.type === 'expense').length < 3) {
      toast({
        variant: "destructive",
        title: "Not Enough Data",
        description: "Please add at least 3 expenses to generate a prediction.",
      });
      setIsLoading(false);
      return;
    }

    const result = await predictExpensesAction();

    if (result.success && result.data) {
      setPrediction(result.data);
      toast({
        title: "Prediction Generated!",
        description: "Here's what your next month might look like.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: result.message || "An unexpected error occurred.",
      });
    }

    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="space-y-1.5">
          <CardTitle>AI Expense Forecast</CardTitle>
          <CardDescription>Predict your future monthly expenses.</CardDescription>
        </div>
        <Button size="sm" onClick={handlePrediction} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          Generate
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            <p className="ml-4">Our AI is analyzing your spending...</p>
          </div>
        )}
        {!isLoading && !prediction && (
          <div className="text-center text-sm text-muted-foreground p-8 border-dashed border-2 rounded-lg">
            Click 'Generate' to get an AI-powered forecast of your expenses for the next month.
          </div>
        )}
        {prediction && (
          <Alert>
            <Wand2 className="h-4 w-4" />
            <AlertTitle>Future Expense Prediction</AlertTitle>
            <AlertDescription>
                <p className="font-semibold mt-2">Predicted Expenses:</p>
                <p className="whitespace-pre-wrap">{prediction.predictedExpenses}</p>
                <p className="font-semibold mt-2">Confidence Level:</p>
                <p className="capitalize">{prediction.confidenceLevel}</p>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
