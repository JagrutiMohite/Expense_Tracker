# Expense Tracker

A personal finance dashboard for logging income and expenses, tracking monthly budgets, and seeing where your money goes. Built with React, TypeScript and Redux Toolkit.

**Live demo:** https://expense-tracker-by-j.netlify.app/

![Expense Tracker screenshot](./screenshot.png)

## Features

- **Add transactions** as income or expense, with a category, amount and date
- **Dashboard** with total balance, this month's income and expense, and the change compared with last month
- **Income trend** bar chart that totals income for each month
- **Expense by category** pie chart for the current month, with a legend
- **Budgets by category** with progress bars, an over-budget warning, and editable limits
- **Transaction list** with search, a type filter (income or expense) and a category filter
- **Saved in your browser:** transactions and budget limits persist between visits

## Tech stack

- React with TypeScript (strict mode)
- Redux Toolkit and React Redux for state management
- Recharts for the bar and pie charts
- Tailwind CSS for styling
- React Icons for icons
- Vite for development and builds

## Getting started

```bash
git clone https://github.com/JagrutiMohite/<repo-name>.git
cd <repo-name>
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # type-checks with tsc, then builds for production
npx tsc --noEmit  # type-check only
```

Requires a current Node.js LTS release.

## Project structure

```
src/
├── components/
│   ├── AddExpenseForm.tsx        form for new income or expense
│   ├── BudgetCategoryCard.tsx    per-category budget bars with inline editing
│   ├── Dashboard.tsx             balance and month-over-month summary
│   ├── ExpenseCategoryChart.tsx  pie chart and legend
│   ├── SpendingChart.tsx         income trend bar chart
│   ├── TransactionItem.tsx       one row in the list
│   └── TransactionList.tsx       list with search and filters
├── store/
│   ├── features/
│   │   ├── budgets/budgetsSlice.ts
│   │   └── transactions/transactionsSlice.ts
│   ├── store.ts                  configureStore, localStorage subscription
│   └── hooks.ts                  typed useAppDispatch and useAppSelector
├── utils/
│   ├── format.ts                 date formatting helpers
│   └── storage.ts                safe localStorage load and save
├── types.ts                      shared types and category lists
├── App.tsx                       computes monthly totals and lays out the page
└── index.tsx
```

## How it works

**Data model.** Everything starts from one list of transactions:

```ts
interface Transaction {
  id: string;
  type: "income" | "expense";
  price: number;
  category: Category;
  date: string; // "YYYY-MM-DD"
}
```

**Derived state, not duplicated state.** Only transactions and budget limits are stored. The balance, monthly totals, month-over-month differences, pie chart data and budget progress are all calculated from the transaction list on each render, so they can't get out of sync. Deleting or changing a transaction updates every chart.

**Categories are typed once.** The category lists are `as const` arrays in `types.ts`, and the types are built from them:

```ts
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
export type Budget = Record<ExpenseCategory, number>;
```

That gives the form's dropdown and the type system a single source of truth. Budgets only exist for expense categories, and TypeScript reports an error if a category is missing a budget or a typo is used.

**Dates are handled in local time.** Dates are stored as plain `YYYY-MM-DD` strings and read with a local-time offset. Parsing the bare string with `new Date("2026-12-01")` reads it as UTC and shifts it to the previous day in US time zones, which put transactions dated the 1st into the wrong month.

**Persistence.** The Redux store is saved to `localStorage` on every change and loaded when the app starts. Loading is wrapped in `try/catch` and validated, so unavailable storage or corrupted data starts the app empty instead of crashing it.

## Migration notes

The app began as a JavaScript project with Redux Toolkit and was migrated to TypeScript one file at a time (`allowJs` during the migration, strict mode at the end). The migration surfaced a few real bugs: a UTC date shift, month lookups that matched by month name instead of year and month, and a previous-month calculation that broke on the 29th to 31st.

## Limitations

- Data stays in one browser on one device, with no accounts or syncing
- Clearing site data deletes everything
- Single currency (USD)

## Roadmap

- [ ] Delete and edit transactions
- [ ] React Router: separate pages for dashboard, transactions and budgets
- [ ] "Load sample data" button for demos
- [ ] Export and import as a JSON file
- [ ] Sign-in and a hosted database for syncing across devices
- [ ] Tests for the monthly totals logic
