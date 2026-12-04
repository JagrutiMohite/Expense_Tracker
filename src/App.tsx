import "./styles.css";
import Dashboard from "./components/Dashboard";
import AddExpenseForm from "./components/AddExpenseForm";
import TransactionList from "./components/TransactionList";
import ExpenseCategoryChart from "./components/ExpenseCategoryChart";
import BudgetCategoryCard from "./components/BudgetCategoryCard";
import {useAppSelector} from './store/hooks';
import type {CategorySpend, ExpenseCategory, MonthlyTotal} from './types';

export default function App() {
  const budget = useAppSelector((state) => state.budgets);
  const transactions = useAppSelector((state) => state.transactions);

  const currentMonthKey = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`;
  const currentMonthName = new Date().toLocaleDateString("default", { month: "long" });
  const previousMonthName = new Date(new Date().setMonth(new Date().getMonth() - 1)).toLocaleDateString("default", { month: "long" });

  const totalsByCategory = transactions
  .filter((e) => e.type === "expense" && e.date.startsWith(currentMonthKey))
  .reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.price;
    return acc;
  }, {});

  const summarizedExpenses: CategorySpend[] = Object.entries(totalsByCategory).map(([category, price])=>({
    category: category as ExpenseCategory,
    price
  }))

  const incomeByMonth = transactions
  .filter((t) => t.type === "income")
  .reduce<Record<string, { label: string; total: number }>>((acc, t) => {
    const dateObj = new Date(`${t.date}T00:00:00`);
    const monthKey = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}`;
    if (!acc[monthKey]) {
      acc[monthKey] = {
        label: dateObj.toLocaleDateString("default", { month: "long" }),
        total: 0,
      };
    }
    acc[monthKey].total += t.price;
    return acc;
  }, {});

  const incomeTrend: MonthlyTotal[] = Object.entries(incomeByMonth)
  .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
  .map(([key, { label, total }]) => ({ key, date: label, price: total }));

  const expenseByMonth = transactions.filter((t)=> t.type === "expense")
  .reduce<Record<string, { label: string; total: number }>>((acc, t) => {
    const dateObj = new Date(t.date)
    const monthKey = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}`;
    if (!acc[monthKey]) {
      acc[monthKey] = {
        label: dateObj.toLocaleDateString("default", { month: "long" }),
        total: 0,
      };
    }
    acc[monthKey].total += t.price;
    return acc;
  }, {})

 const expenseTrend: MonthlyTotal[] = Object.entries(expenseByMonth)
  .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
  .map(([key, { label, total }]) => ({ key, date: label, price: total }));

  const totalIncomeOfAllMonths = transactions.filter((t) => t.type === "income").reduce((sum,t)=> sum + t.price, 0)
  const totalExpensesOfAllMonths = transactions.filter((t) => t.type === "expense").reduce((sum,t) => sum + t.price, 0)
  const totalBalanceOfAllMonths = totalIncomeOfAllMonths - totalExpensesOfAllMonths


  const currentMonthIncomeObj = incomeTrend.find((item) => item.date === currentMonthName)
  const currentMonthIncome = currentMonthIncomeObj ? currentMonthIncomeObj.price : 0;
  const currentMonthExpenseObj = expenseTrend.find((item) => item.date === currentMonthName)
  const currentMonthExpense = currentMonthExpenseObj ? currentMonthExpenseObj.price : 0;

  const previousMonthIncomeObj = incomeTrend.find((item) => item.date === previousMonthName)
  const previousMonthIncome = previousMonthIncomeObj ? previousMonthIncomeObj.price : 0;
  const previousMonthExpenseObj = expenseTrend.find((item) => item.date === previousMonthName)
  const previousMonthExpense = previousMonthExpenseObj ? previousMonthExpenseObj.price : 0;

  const incomeDiff = currentMonthIncome - previousMonthIncome;
  const expenseDiff = currentMonthExpense - previousMonthExpense;


  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl text-text-primary font-bold text-center py-6">
          Expense tracker
        </h1>
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          <div className="flex flex-col gap-4">
            <div className="bg-surface border border-border-subtle rounded-xl p-4 text-text-primary">
              <AddExpenseForm />
            </div>
            <div className="bg-surface border border-border-subtle p-5 rounded-xl">
              <ExpenseCategoryChart expenses={summarizedExpenses} currentMonthName={currentMonthName} />
            </div>
          </div>

          <div className="bg-surface border border-border-subtle rounded-xl p-4 text-text-primary">
            <Dashboard income={incomeTrend} totalBalanceOfAllMonths={totalBalanceOfAllMonths} currentMonthIncome={currentMonthIncome} currentMonthExpense={currentMonthExpense} incomeDiff={incomeDiff} expenseDiff={expenseDiff} currentMonthName={currentMonthName} previousMonthName={previousMonthName}/>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-surface border border-border-subtle rounded-xl p-4 text-text-primary">
              <TransactionList />
            </div>
            <div className="bg-surface border border-border-subtle p-5 rounded-xl mb-10">
              <BudgetCategoryCard budget={budget} expenses={summarizedExpenses} currentMonthName={currentMonthName}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
