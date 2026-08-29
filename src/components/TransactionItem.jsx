const gradientList = [
    "from-purple-500 to-pink-500",
    "from-blue-400 to-indigo-600",
    "from-orange-400 to-red-500",
    "from-green-400 to-emerald-600",
    "from-yellow-400 to-amber-600"
    ];

export default function TransactionItem({transaction, index}){

    const gradientClass = gradientList[index % gradientList.length]

    return (
        <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradientClass}`}/>
            <div>
                <div>{transaction.category}</div>
                <div className="text-gray-300 text-sm">{new Date(transaction.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}</div>
            </div>
            </div>
            <div className="font-semibold">${transaction.price}</div>
        </div>
    )
}