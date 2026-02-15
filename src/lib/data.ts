import type { Transaction } from "./types";
import { categories } from "./categories";
import { subDays } from "date-fns";

const titles = [
  "Grocery run at FreshMart", "Monthly rent payment", "Gasoline top-up", "Morning coffee", "Cinema tickets for 'Dune'",
  "New headphones from TechStore", "Doctor's visit co-pay", "Electricity bill", "Dinner with friends at The Italian Place",
  "Spotify subscription", "Stock purchase: AAPL", "Train ticket to downtown", "Lunch at office cafeteria", "New book: 'The Silent Patient'",
  "Weekend trip to the mountains", "Internet bill", "Yoga class pass", "Uber ride home", "Birthday gift for Mom", "Water bill"
];

let transactions: Transaction[] = [];

for (let i = 0; i < 150; i++) {
  const category = categories[Math.floor(Math.random() * categories.length)];
  const date = subDays(new Date(), Math.floor(Math.random() * 365));
  
  transactions.push({
    id: `txn_${i + 1}`,
    title: titles[Math.floor(Math.random() * titles.length)],
    amount: parseFloat((Math.random() * 200 + 5).toFixed(2)),
    date: date.toISOString(),
    category: category.value,
    notes: Math.random() > 0.5 ? "Some optional notes about this transaction." : undefined,
  });
}

// Sort by date descending
transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export const getTransactions = async () => {
    // In a real app, you would fetch this from a database
    return transactions;
}

export const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
        id: `txn_${Date.now()}`,
        ...transaction,
    };
    transactions.unshift(newTransaction);
    transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return newTransaction;
}

export const editTransaction = async (id: string, transactionData: Partial<Transaction>) => {
    const index = transactions.findIndex(t => t.id === id);
    if (index !== -1) {
        transactions[index] = { ...transactions[index], ...transactionData };
        transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        return transactions[index];
    }
    return null;
}

export const deleteTransaction = async (id: string) => {
    const index = transactions.findIndex(t => t.id === id);
    if (index !== -1) {
        transactions.splice(index, 1);
        return true;
    }
    return false;
}
