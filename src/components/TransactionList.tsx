import TransactionItem from './TransactionItem';
import {useAppSelector} from '../store/hooks';
import {useState} from 'react';
import { Category, TransactionType } from '../types';

export default function TransactionList(){

    const transactions = useAppSelector((state)=>state.transactions)
    const [searchTerm, setSearchTerm] = useState("")
    const [typeFilter, setTypeFilter] = useState<TransactionType | "All">("All")
    const [categoryFilter, setCategoryFilter] = useState<Category | "All">("All")

    const filteredTransactions = transactions.filter((t)=>{
        const matchesType = typeFilter === "All" || t.type === typeFilter;
        const matchesCategory = categoryFilter === "All" || t.category === categoryFilter;
        const matchesSearchTerm = searchTerm === "" || t.category.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesType && matchesCategory && matchesSearchTerm;
    })


    return(
        <div>
            <h1 className="font-bold text-text-primary p-3 text-lg text-center">Transactions</h1>
            <div className='flex flex-col gap-2 mb-3'>
                <input type='text' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} className='border border-border-subtle rounded-lg p-2 w-full bg-transparent text-white' placeholder='Search Item here...'/>
                <div className='flex gap-2'>
                    <select value={typeFilter} onChange={(e)=> setTypeFilter(e.target.value as TransactionType | "All")} className="flex-1 border border-border-subtle rounded-lg p-2 bg-transparent text-white text-sm">
                        <option value="All">All Types</option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                    <select value={categoryFilter} onChange={(e)=>setCategoryFilter(e.target.value as Category | "All")} className="flex-1 border border-border-subtle rounded-lg p-2 bg-transparent text-white text-sm">
                        <option value="All">All Categories</option>
                        {
                            [...new Set(transactions.map((t)=>t.category))].map((cat)=>(
                                <option key={cat}>{cat}</option>
                            ))
                        }
                    </select>
                </div>
            </div>
            <div className="border border-border-subtle rounded-lg">
            {
                filteredTransactions.map((transaction, index)=>(
                     <TransactionItem key={transaction.id || index} transaction={transaction} index={index}/>
                ))
            }
            </div>
        </div>
    )
}