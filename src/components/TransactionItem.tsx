import type {Transaction} from '../types';
import { formatDate } from "../utils/format";
import { GoTrash } from "react-icons/go";
import { useAppDispatch } from "../store/hooks";
import { deleteTransaction } from "../store/features/transactions/transactionsSlice";

interface props{
    transaction: Transaction;
    index: number;
}

const expenseGradients = [
  "from-rose-400 to-red-600",
  "from-orange-400 to-amber-600",
  "from-amber-400 to-yellow-600",
  "from-purple-500 to-indigo-600",
  "from-pink-500 to-rose-600",
  "from-slate-500 to-zinc-700",
];

const incomeGradients = [
  "from-emerald-400 to-teal-600",
  "from-green-400 to-emerald-600",
  "from-cyan-400 to-blue-600",
  "from-sky-400 to-indigo-500",
  "from-teal-400 to-cyan-600",
  "from-lime-400 to-green-600",
];

export default function TransactionItem({transaction, index}: props){

    const dispatch = useAppDispatch()

    function handleDelete() {
        dispatch(deleteTransaction(transaction.id))
    }

    const gradientClass = transaction.type === "expense" ? expenseGradients[index % expenseGradients.length] : incomeGradients[index % incomeGradients.length]

    return (
        <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradientClass}`}/>
            <div>
                <div>{transaction.category}</div>
                <div className="text-gray-300 text-sm">{formatDate(transaction.date)}</div>
            </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="font-semibold">${transaction.price}</div>
                <button type="button" onClick={handleDelete}     className="text-gray-300 hover:text-red-400 cursor-pointer">
                    <GoTrash size={18}/>
                </button>
            </div>
        </div>
    )
}