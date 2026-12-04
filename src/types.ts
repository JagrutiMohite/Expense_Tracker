export const EXPENSE_CATEGORIES = [
    "Food",
    "Groceries",
    "Transport",
    "Housing",
    "Utilities",
    "Entertainment",
    "Shopping",
    "Health",
    "Education",
    "Travel",
    "Subscriptions",
    "Insurance",
    "Personal Care",
    "Gifts & Donations",
    "Other"
] as const;

export const INCOME_CATEGORIES = [
    "Salary", "Freelance", "Investments", "Gifts", "Other",
] as const;

export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
export type IncomeCategory = typeof INCOME_CATEGORIES[number];
export type Category = ExpenseCategory | IncomeCategory;

export type TransactionType = "income" | "expense";

export type Budget = Record<ExpenseCategory, number>;

export interface CategorySpend{
    category: ExpenseCategory;
    price: number;
}

export interface MonthlyTotal{
    key: string;
    date: string;
    price: number;
}

export interface Transaction {
    id: string;
    type: TransactionType;
    price: number;
    category: Category;
    date: string; 
}