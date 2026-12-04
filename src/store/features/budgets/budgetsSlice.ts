import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Budget, ExpenseCategory } from "../../../types";
import { loadFromStorage } from "../../../utils/storage";

export const BUDGETS_KEY = "expense-tracker:budgets";


const defaultBudgets: Budget = {
  Food: 400,
  Groceries: 300,
  Transport: 200,
  Housing: 2500,
  Utilities: 250,
  Entertainment: 150,
  Shopping: 200,
  Health: 150,
  Education: 100,
  Travel: 300,
  Subscriptions: 100,
  Insurance: 200,
  "Personal Care": 100,
  "Gifts & Donations": 100,
  Other: 200,
};

const initialState: Budget = {
  ...defaultBudgets,
  ...loadFromStorage<Partial<Budget>>(BUDGETS_KEY, {}),
};

const budgetSlice = createSlice({
    name: "budgets",
    initialState,
    reducers:{
        setBudgetLimit(state, action: PayloadAction<{category: ExpenseCategory, limit: number}>){
            const {category, limit} = action.payload;
            state[category] = limit
        }
    }
})

export const {setBudgetLimit} = budgetSlice.actions;
export const budgetReducer = budgetSlice.reducer;