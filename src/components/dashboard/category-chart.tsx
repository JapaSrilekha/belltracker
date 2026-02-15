"use client";

import React from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

import type { Transaction } from "@/lib/types";
import { categories, categoryMap } from "@/lib/categories";
import { formatCurrency } from "@/lib/utils";
import { ChartTooltipContent } from "@/components/ui/chart";

export function CategoryChart({ transactions }: { transactions: Transaction[] }) {
  const data = React.useMemo(() => {
    const categoryTotals: { [key: string]: number } = {};
    for (const t of transactions) {
      if (!categoryTotals[t.category]) {
        categoryTotals[t.category] = 0;
      }
      categoryTotals[t.category] += t.amount;
    }

    return categories
      .map((c) => ({
        name: c.label,
        total: categoryTotals[c.value] || 0,
        fill: c.color,
      }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => formatCurrency(value as number)}
        />
        <Tooltip
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent />}
        />
        <Bar dataKey="total" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
