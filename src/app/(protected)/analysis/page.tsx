import { getTransactions } from "@/lib/data";
import { AnalysisTool } from "@/components/analysis/analysis-tool";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function AnalysisPage() {
  const transactions = await getTransactions();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending Habit Analysis</CardTitle>
        <CardDescription>
          Use our AI-powered tool to analyze your spending habits against your
          financial goals. Describe your goals below and get an instant analysis
          based on your transaction history.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AnalysisTool transactions={transactions} />
      </CardContent>
    </Card>
  );
}
