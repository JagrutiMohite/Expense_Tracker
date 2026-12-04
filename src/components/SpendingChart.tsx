import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
} from "recharts";
import type { MonthlyTotal } from "../types";

interface Props {
  income: MonthlyTotal[];
}

export default function SpendingChart({income}: Props) {
  if (!income || income.length === 0) {
    return (
      <div>
        <div className="text-sm mb-2 text-white">Income trend</div>
        <div className="flex items-center justify-center h-[180px] text-gray-200 text-sm border border-dashed border-border-subtle rounded-lg">
          No income data available
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="text-sm mb-2 text-white">Income trend</div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={income}>
          <XAxis dataKey="date" stroke="#fff" />
          <Bar dataKey="price" fill="#f59e0b" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
