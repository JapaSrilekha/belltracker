import {
  Car,
  Film,
  HeartPulse,
  Home,
  Plane,
  ShoppingBag,
  Utensils,
  BookOpen,
  TrendingUp,
  Receipt,
} from "lucide-react";
import type { Category } from "./types";

export const categories: Category[] = [
  { value: "food", label: "Food & Drink", icon: Utensils, color: "hsl(var(--chart-1))" },
  { value: "housing", label: "Housing", icon: Home, color: "hsl(var(--chart-2))" },
  { value: "transport", label: "Transport", icon: Car, color: "hsl(var(--chart-3))" },
  { value: "travel", label: "Travel", icon: Plane, color: "hsl(var(--chart-4))" },
  { value: "shopping", label: "Shopping", icon: ShoppingBag, color: "hsl(var(--chart-5))" },
  { value: "health", label: "Health", icon: HeartPulse, color: "hsl(20, 80%, 55%)" },
  { value: "entertainment", label: "Entertainment", icon: Film, color: "hsl(300, 70%, 50%)" },
  { value: "education", label: "Education", icon: BookOpen, color: "hsl(250, 65%, 55%)" },
  { value: "investments", label: "Investments", icon: TrendingUp, color: "hsl(120, 40%, 45%)" },
  { value: "bills", label: "Bills & Utilities", icon: Receipt, color: "hsl(210, 50%, 50%)" },
];

export const categoryMap = new Map(categories.map(c => [c.value, c]));
