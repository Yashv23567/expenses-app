interface Expense {
  amount: number
  category: string
}

interface DashboardProps {
  expenses: Expense[]
}

const Dashboard = ({ expenses }: DashboardProps) => {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)

  const expensesByCategory = expenses.reduce((acc: Record<string, number>, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount
    return acc
  }, {})

  const topCategory = Object.entries(expensesByCategory).sort(([, a], [, b]) => b - a)[0]

  const categoryEmojis: Record<string, string> = {
    food: '🍔',
    transport: '🚗',
    entertainment: '🎬',
    utilities: '💡',
    healthcare: '🏥',
    other: '📦',
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Total Expenses */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
        <p className="text-sm font-medium opacity-90">Total Expenses</p>
        <p className="text-3xl font-bold mt-2">${totalExpenses.toFixed(2)}</p>
      </div>

      {/* Number of Expenses */}
      <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-lg shadow-lg p-6">
        <p className="text-sm font-medium opacity-90">Total Transactions</p>
        <p className="text-3xl font-bold mt-2">{expenses.length}</p>
      </div>

      {/* Top Category */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow-lg p-6 col-span-2">
        <p className="text-sm font-medium opacity-90">Top Category</p>
        {topCategory ? (
          <div className="flex items-center justify-between mt-2">
            <span className="text-2xl">
              {categoryEmojis[topCategory[0]]} {topCategory[0].charAt(0).toUpperCase() + topCategory[0].slice(1)}
            </span>
            <span className="text-2xl font-bold">${topCategory[1].toFixed(2)}</span>
          </div>
        ) : (
          <p className="text-lg mt-2 opacity-75">No expenses yet</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard
