import type { LucideIcon } from "lucide-react";

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  date: string; // ISO string
  category: string;
  notes?: string;
};

export type Category = {
  value: string;
  label: string;
  icon: LucideIcon;
  color: string;
};
