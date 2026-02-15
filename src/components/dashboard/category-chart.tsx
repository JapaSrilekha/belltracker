"use client";

import React from "react";
import { Bar, BarChart, Cell, Tooltip, XAxis, YAxis } from "recharts";

import type { Transaction } from "@/lib/types";
import { categories } from "@/lib/categories";
import { formatCurrency } from "@/lib/utils";
import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartConfig = {
  total: {
    label: "Total",
  },
} satisfies ChartConfig;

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
    <ChartContainer config={chartConfig} className="h-[350px] w-full">
      <BarChart
        accessibilityLayer
        data={data}
        margin={{
          bottom: 40,
        }}
      >
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          interval={0}
          tick={{ angle: -45, textAnchor: "end" }}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => formatCurrency(value as number)}
        />
        <Tooltip
          cursor={{ fill: "hsl(var(--muted))" }}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="total" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
