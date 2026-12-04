import {useState} from 'react';
import {useAppDispatch} from '../store/hooks';
import {addTransaction} from '../store/features/transactions/transactionsSlice';
import {EXPENSE_CATEGORIES, INCOME_CATEGORIES} from '../types';
import type {Category, Transaction, TransactionType} from '../types';

export default function AddExpenseForm() {

  const dispatch = useAppDispatch()
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState<Category | ''>('')
  const [price, setPrice] = useState('')
  const [date, setDate] = useState('')

  function changeType(newType: TransactionType){
      setType(newType)
      setCategory('')
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    if (category === "") return;
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      type,
      category,
      price: Number(price),
      date
    }
    dispatch(addTransaction(newTransaction))
    handleClearForm()
  }

  function handleClearForm(){
    setCategory('')
    setPrice('')
    setType('expense')
    setDate('')
  }


  const categoryOptions: readonly Category[] = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <div>
      <h1 className="font-bold text-text-primary p-2 text-lg text-center">
        Add expense
      </h1>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2 py-2">
          <div className="grid grid-cols-2 gap-4 py-2 justify-between">
            <button type="button" onClick={()=>changeType("income")} className={`border border-border-subtle rounded-lg p-2 hover:bg-gradient-to-br hover:from-gradient1-start hover:to-gradient1-end cursor-pointer ${type === 'income'? 'bg-gradient-to-r from-gradient1-start to-gradient1-end': ''}`}>
              Income
            </button>
            <button type='button' onClick={()=>changeType("expense")} className={`border border-border-subtle rounded-lg p-2 hover:bg-gradient-to-br hover:from-gradient1-start hover:to-gradient1-end cursor-pointer ${type === 'expense' ? 'bg-gradient-to-r from-gradient1-start to-gradient1-end':''}`}>
              Expense
            </button>
          </div>

          <select value={category} onChange={(e)=>setCategory(e.target.value  as Category)} className="border border-border-subtle rounded-lg p-2 w-full bg-transparent cursor-pointer">
            <option value="" disabled hidden>Category</option>
            {
              categoryOptions.map((option)=><option key={option} value={option}>{option}</option>)
            }
          </select>
          <input
            type="number"
            className="border border-border-subtle rounded-lg p-2 w-full"
            placeholder='$0.00'
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            type="date"
            className="border border-border-subtle rounded-lg p-2 w-full [color-scheme:dark] [&::-webkit-datetime-edit]:text-gray-400
                [&::-webkit-datetime-edit-fields-wrapper]:text-gray-400 cursor-pointer"
            placeholder="mm/dd/yyyy"
            value={date}
            onChange={(e)=>setDate(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4 py-2 justify-between">
            <button type='submit' className="border border-border-subtle rounded-lg p-2 hover:bg-gradient-to-br hover:from-gradient1-start hover:to-gradient1-end cursor-pointer">
              + Add
            </button>
            <button type='button' onClick={handleClearForm} className="border border-border-subtle rounded-lg p-2 hover:bg-gradient-to-br hover:from-gradient1-start hover:to-gradient1-end cursor-pointer">
              × Clear
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
