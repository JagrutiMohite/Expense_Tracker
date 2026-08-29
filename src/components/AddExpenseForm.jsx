import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {addTransaction} from '../store/store';

export default function AddExpenseForm() {

  const dispatch = useDispatch()

  const [type, setType] = useState('')
  const [category, setCategory] = useState('')
  const [price, setPrice] = useState('')
  const [date, setDate] = useState('')

  function handleSubmit(e){
    e.preventDefault();
    dispatch(addTransaction({type,category,price,date}))
    handleClearForm()
  }

  function handleClearForm(){
    setType('')
    setCategory('')
    setPrice('')
    setDate('')
  }

  const expenseCategories = [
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
    "Other",
  ];

  const incomeCategories = [
    "Salary",
    "Freelance",
    "Investments",
    "Gifts",
    "Other",
  ];

  const categoryOptions = type === "Income" ? incomeCategories : expenseCategories;

  return (
    <div>
      <h1 className="font-bold text-text-primary p-2 text-lg text-center">
        Add expense
      </h1>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2 py-2">
          <div className="grid grid-cols-2 gap-4 py-2 justify-between">
            <button type="button" onClick={()=>setType("Income")} className={`border border-border-subtle rounded-lg p-2 hover:bg-gradient-to-br hover:from-gradient1-start hover:to-gradient1-end cursor-pointer ${type === 'Income'? 'bg-gradient-to-r from-gradient1-start to-gradient1-end': ''}`}>
              Income
            </button>
            <button type='button' onClick={()=>setType("Expense")} className={`border border-border-subtle rounded-lg p-2 hover:bg-gradient-to-br hover:from-gradient1-start hover:to-gradient1-end cursor-pointer ${type === 'Expense' ? 'bg-gradient-to-r from-gradient1-start to-gradient1-end':''}`}>
              Expense
            </button>
          </div>

          <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border border-border-subtle rounded-lg p-2 w-full bg-transparent cursor-pointer">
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
            onChange={(e) => setPrice(Number(e.target.value))}
          />
          <input
            type="date"
            className="border border-border-subtle rounded-lg p-2 w-full [&::-webkit-datetime-edit]:text-gray-400
                [&::-webkit-datetime-edit-fields-wrapper]:text-gray-400"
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
