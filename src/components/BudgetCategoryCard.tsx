import {useState} from 'react';
import {useAppDispatch} from '../store/hooks';
import type {CategorySpend, Budget, ExpenseCategory} from '../types';
import { setBudgetLimit } from '../store/store';


const colorList = [
  "bg-pink-500",
  "bg-blue-500",
  "bg-amber-500",
  "bg-yellow-500",
  "bg-green-500",
  "bg-teal-500"
]

interface Props{
  budget: Budget;
  expenses: CategorySpend[];
  currentMonthName: string;
}

export default function BudgetCategoryCard({budget, expenses, currentMonthName}: Props) {
  const dispatch = useAppDispatch()
  const [editingCategory, setEditingCategory] = useState<ExpenseCategory | null>(null)
  const [editValue, setEditValue] = useState("")

  function startEditing(category: ExpenseCategory){
    setEditingCategory(category);
    setEditValue(String(budget[category]))
  }

  function handleSave(category: ExpenseCategory){
    dispatch(setBudgetLimit({category, limit: Number(editValue)}))
    setEditingCategory(null);
  }

  return (
    <div>
      <div className="text-sm mb-2 text-white">Budget by category of {currentMonthName}</div>
      {
        expenses.map((expense, index)=>{
          const colorClass = colorList[index % colorList.length]
          const limit = budget[expense.category] || 1;
          const isEditing = editingCategory === expense.category
          const isOverBudget = expense.price > limit;

          return (
            <div key={expense.category} className='pb-3'>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-white">{expense.category} {isOverBudget && <span className="text-red-500 text-xs">⚠</span>}</span>
              {
                isEditing ? (
                  <div className="flex items-center gap-1">
                    <span className='text-sm text-white'>$</span>
                    <input type='number' value={editValue} onChange={(e)=>setEditValue(e.target.value)} autoFocus 
                    className='w-16 bg-transparent border-b border-white text-sm text-white'/>
                    <button onClick={() => handleSave(expense.category)}  className="text-xs text-green-400 ml-1">Save</button>
                    <button onClick={() => setEditingCategory(null)}  className="text-xs text-gray-400">Cancel</button>
                  </div>
                ): (
                  <span className="text-sm font-bold text-white cursor-pointer" onClick={()=>startEditing(expense.category)}>${expense.price} of ${limit} ✎</span>
                )
              }
            </div>
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${isOverBudget ? "bg-red-500" : colorClass} rounded-full transition-all`}
                style={{ width: `${Math.min((expense.price / limit) * 100, 100)}%` }}
              />
            </div>
          </div>
        )})
      }
    </div>
  );
}
