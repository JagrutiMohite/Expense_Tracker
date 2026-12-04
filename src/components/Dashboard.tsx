import SpendingChart from "./SpendingChart";
import { GoArrowDown, GoArrowUp } from "react-icons/go";
import type { MonthlyTotal } from "../types";

interface Props {
  income: MonthlyTotal[];
  totalBalanceOfAllMonths: number;
  currentMonthIncome: number;
  currentMonthExpense: number;
  incomeDiff: number;
  expenseDiff: number;
  currentMonthName: string;
  previousMonthName: string;
} 

export default function Dashboard({income, totalBalanceOfAllMonths, currentMonthIncome, currentMonthExpense, incomeDiff, expenseDiff, currentMonthName, previousMonthName}: Props) {
  return (
    <div className="bg-surface p-4 text-text-primary">
      <div className="bg-gradient-to-br from-gradient1-start to-gradient1-end p-5 mb-3 rounded-xl border border-border-subtle">
        <div className="text-sm mb-2">Total balance</div>
        <div className="text-4xl font-semibold">${totalBalanceOfAllMonths.toLocaleString()}</div>
        <div className="flex items-center justify-between">
          <div className="flex flex-col pt-10 pb-2">
            <span className="flex items-center gap-1 text-sm">
              <GoArrowUp className="text-base" /> {currentMonthName} Income
            </span>
            <div className="text-xl font-semibold">${currentMonthIncome.toLocaleString()}</div>
            <span className="text-xs text-gray-300 mt-1">
              {incomeDiff >= 0 ? `+$${incomeDiff.toLocaleString()}` : `-$${Math.abs(incomeDiff).toLocaleString()}`} vs {previousMonthName}
            </span>
          </div>
          <div className="flex flex-col pt-10 pb-2">
            <span className="flex items-center gap-1 text-sm">
              <GoArrowDown className="text-base" /> {currentMonthName} Expense
            </span>
            <div className="text-xl font-semibold">${currentMonthExpense.toLocaleString()}</div>
            <span className="text-xs text-gray-300 mt-1">
              {expenseDiff >= 0 ? `+$${expenseDiff.toLocaleString()}` : `-$${Math.abs(expenseDiff).toLocaleString()}`} vs {previousMonthName}
            </span>
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-br from-gradient2-start to-gradient2-end p-5 mb-3 border border-border-subtle rounded-xl">
        <SpendingChart income={income} />
      </div>
    </div>
  );
}
