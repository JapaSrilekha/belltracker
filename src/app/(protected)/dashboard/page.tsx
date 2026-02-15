import { getTransactions } from "@/lib/data";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function DashboardPage() {
  const transactions = await getTransactions();

  return (
    <div className="grid gap-4 md:gap-8">
      <SummaryCards transactions={transactions} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Category Breakdown</CardTitle>
            <CardDescription>
              Spending distribution across categories for the last 365 days.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <CategoryChart transactions={transactions} />
          </CardContent>
        </Card>
        <RecentTransactions transactions={transactions} />
      </div>
    </div>
  );
}
