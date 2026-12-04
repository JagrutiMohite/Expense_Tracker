import {configureStore} from '@reduxjs/toolkit';
import { transactionsReducer, addTransaction, TRANSACTIONS_KEY} from './features/transactions/transactionsSlice'; 
import { budgetReducer, setBudgetLimit, BUDGETS_KEY} from './features/budgets/budgetsSlice';
import {saveToStorage} from '../utils/storage';




const store = configureStore({
    reducer:{
        transactions: transactionsReducer,
        budgets: budgetReducer
    }
})

store.subscribe(()=>{
    const {transactions, budgets} = store.getState();
    saveToStorage(TRANSACTIONS_KEY, transactions);
    saveToStorage(BUDGETS_KEY, budgets);
})

export {store,transactionsReducer,addTransaction,budgetReducer,setBudgetLimit}

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch