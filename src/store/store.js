import {configureStore} from '@reduxjs/toolkit';
import { transactionsReducer, addTransaction} from './features/transactions/transactionsSlice'; 
import { budgetReducer, setBudgetLimit } from './features/budgets/budgetsSlice';


const store = configureStore({
    reducer:{
        transactions: transactionsReducer,
        budgets: budgetReducer
    }
})

export {store,transactionsReducer,addTransaction,budgetReducer,setBudgetLimit}