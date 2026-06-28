import { useState } from 'react'
import ExpenseList from './components/ExpenseList'
import ExpenseForm from './components/ExpenseForm'
import Dashboard from './components/Dashboard'

function App() {
  const [expenses, setExpenses] = useState<any[]>([])
  const [filter, setFilter] = useState('all')

  const handleAddExpense = (expense: any) => {
    setExpenses([...expenses, { ...expense, id: Date.now() }])
  }

  const handleDeleteExpense = (id: number) => {
    setExpenses(expenses.filter(exp => exp.id !== id))
  }

  const filteredExpenses = filter === 'all' 
    ? expenses 
    : expenses.filter(exp => exp.category === filter)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-6 shadow-lg">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold">💰 Expenses App</h1>
          <p className="text-blue-100 mt-2">Track and manage your expenses</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-1">
            <ExpenseForm onAddExpense={handleAddExpense} />
          </div>

          {/* Right: Dashboard and List */}
          <div className="lg:col-span-2 space-y-8">
            <Dashboard expenses={filteredExpenses} />
            <ExpenseList 
              expenses={filteredExpenses} 
              onDelete={handleDeleteExpense}
              onFilterChange={setFilter}
              filter={filter}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
