import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {Transaction} from '../../../types';
import {loadFromStorage} from '../../../utils/storage';

export const TRANSACTIONS_KEY = "expense-tracker:transactions";
const saved = loadFromStorage<unknown>(TRANSACTIONS_KEY, []);

const initialState: Transaction[] = Array.isArray(saved) ? saved : [];

const transactionsSlice = createSlice({
    name: "transactions",
    initialState,
    reducers: {
        addTransaction(state, action: PayloadAction<Transaction>){
            state.push(action.payload)
        },
        deleteTransaction(state, action: PayloadAction<string>){
            return state.filter((t)=> t.id !== action.payload)
        }
    }
})

export const {addTransaction, deleteTransaction} = transactionsSlice.actions;
export const transactionsReducer = transactionsSlice.reducer;