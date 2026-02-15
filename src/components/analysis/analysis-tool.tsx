"use client";

import { useState, useTransition } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  analyzeSpendingHabits,
  type SpendingHabitAnalysisOutput,
} from "@/ai/flows/spending-habit-analysis-flow";
import type { Transaction } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  CheckCircle,
  XCircle,
  Lightbulb,
  Loader2,
  Sparkles,
} from "lucide-react";

export function AnalysisTool({ transactions }: { transactions: Transaction[] }) {
  const [financialGoals, setFinancialGoals] = useState("");
  const [analysisResult, setAnalysisResult] =
    useState<SpendingHabitAnalysisOutput | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAnalysis = () => {
    if (!financialGoals) return;
    startTransition(async () => {
      setAnalysisResult(null);
      const result = await analyzeSpendingHabits({
        transactions,
        financialGoals,
      });
      setAnalysisResult(result);
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="financial-goals" className="font-medium">
          Your Financial Goals
        </label>
        <Textarea
          id="financial-goals"
          placeholder="e.g., Save $500 per month for a down payment, reduce spending on dining out by 20%, and invest in my retirement fund."
          value={financialGoals}
          onChange={(e) => setFinancialGoals(e.target.value)}
          className="min-h-[100px]"
        />
      </div>
      <Button
        onClick={handleAnalysis}
        disabled={isPending || !financialGoals}
        className="w-full sm:w-auto"
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-4 w-4" />
            Analyze My Spending
          </>
        )}
      </Button>

      {analysisResult && (
        <div className="space-y-4 rounded-lg border bg-card p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Analysis Results</h3>
          <Alert variant={analysisResult.onTrack ? "default" : "destructive"}>
            {analysisResult.onTrack ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            <AlertTitle>
              {analysisResult.onTrack
                ? "You're on the right track!"
                : "You may be off track."}
            </AlertTitle>
            <AlertDescription>
              {analysisResult.analysisSummary}
            </AlertDescription>
          </Alert>

          <div className="space-y-2">
            <h4 className="flex items-center font-semibold">
              <Lightbulb className="mr-2 h-4 w-4 text-accent" />
              Recommendations
            </h4>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {analysisResult.recommendations.map((rec, index) => (
                <li key={index}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
