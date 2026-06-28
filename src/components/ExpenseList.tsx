import { useState } from 'react'

interface Expense {
  id: number
  description: string
  amount: number
  category: string
  date: string
}

interface ExpenseListProps {
  expenses: Expense[]
  onDelete: (id: number) => void
  onFilterChange: (filter: string) => void
  filter: string
}

const categoryEmojis: Record<string, string> = {
  food: '🍔',
  transport: '🚗',
  entertainment: '🎬',
  utilities: '💡',
  healthcare: '🏥',
  other: '📦',
}

const ExpenseList = ({ expenses, onDelete, onFilterChange, filter }: ExpenseListProps) => {
  const categories = ['all', 'food', 'transport', 'entertainment', 'utilities', 'healthcare', 'other']

  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Expense History</h2>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => onFilterChange(cat)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              filter === cat
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {cat === 'all' ? 'All' : categoryEmojis[cat] + ' ' + cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Expense Items */}
      <div className="space-y-3">
        {sortedExpenses.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No expenses yet. Add one to get started!</p>
        ) : (
          sortedExpenses.map(expense => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center flex-1">
                <span className="text-2xl mr-4">{categoryEmojis[expense.category]}</span>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{expense.description}</p>
                  <p className="text-sm text-gray-500">{new Date(expense.date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold text-lg text-blue-600">${expense.amount.toFixed(2)}</span>
                <button
                  onClick={() => onDelete(expense.id)}
                  className="text-red-500 hover:text-red-700 font-medium transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ExpenseList
