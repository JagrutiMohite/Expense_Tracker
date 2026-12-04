import { PieChart, Pie, Cell } from "recharts";
import type {CategorySpend} from "../types";

const COLORS = ["#d6558a", "#4a7fe0", "#f59e0b", "#fb0808", "#2fb33f", "#11c9b1"];

interface Props{
  expenses: CategorySpend[];
  currentMonthName: string;
}

export default function ExpenseCategoryChart({expenses, currentMonthName}: Props) {

  return (
    <div>
      <div className="text-sm mb-2 text-white">Expense by category of {currentMonthName}</div>
      <div className="flex justify-between items-center">
        <PieChart width={180} height={180}>
          <Pie
            data={expenses}
            dataKey="price"
            nameKey="category"
            outerRadius={80}
          >
            {expenses.map((entry, index) => (
              <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
        <ul className="flex flex-col gap-3">
          {expenses.map((entry, index) => (
            <li key={entry.category} className="flex items-center gap-2 text-white">
              <span
                className="w-4 h-4 rounded"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="text-md">{entry.category} - </span>
              <span className="text-md">${entry.price}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
