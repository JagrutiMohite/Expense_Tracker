import {createSlice} from '@reduxjs/toolkit';

const budgetSlice = createSlice({
    name: "budgets",
    initialState: {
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
  },
    reducers:{
        setBudgetLimit(state, action){
            const {category, limit} = action.payload;
            state[category] = limit
        }
    }
})

export const {setBudgetLimit} = budgetSlice.actions;
export const budgetReducer = budgetSlice.reducer;