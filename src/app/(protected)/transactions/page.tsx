import { getTransactions } from "@/lib/data";
import { TransactionTable } from "@/components/transactions/transaction-table";

export default async function TransactionsPage() {
  const transactions = await getTransactions();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Transactions</h1>
      <p className="text-muted-foreground">
        Manage your expenses and view your transaction history.
      </p>
      <TransactionTable data={transactions} />
    </div>
  );
}
