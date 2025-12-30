'use client'

import { useState, useEffect } from 'react'
import { PlusCircle, Trash2, TrendingUp, TrendingDown, DollarSign, Calendar, User } from 'lucide-react'

interface Transaction {
  id: string
  type: 'debtor' | 'creditor'
  name: string
  amount: number
  description: string
  date: string
}

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [formData, setFormData] = useState({
    type: 'debtor' as 'debtor' | 'creditor',
    name: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  })
  const [filter, setFilter] = useState<'all' | 'debtor' | 'creditor'>('all')

  useEffect(() => {
    const stored = localStorage.getItem('transactions')
    if (stored) {
      setTransactions(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions))
  }, [transactions])

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.amount) return

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: formData.type,
      name: formData.name,
      amount: parseFloat(formData.amount),
      description: formData.description,
      date: formData.date
    }

    setTransactions([newTransaction, ...transactions])
    setFormData({
      type: 'debtor',
      name: '',
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0]
    })
  }

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const filteredTransactions = transactions.filter(t =>
    filter === 'all' ? true : t.type === filter
  )

  const totalDebtors = transactions
    .filter(t => t.type === 'debtor')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalCreditors = transactions
    .filter(t => t.type === 'creditor')
    .reduce((sum, t) => sum + t.amount, 0)

  const netBalance = totalDebtors - totalCreditors

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Daily Accounts Tracker</h1>
          <p className="text-gray-600">Keep track of your debtors and creditors</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Debtors</p>
                <p className="text-3xl font-bold text-green-600">${totalDebtors.toFixed(2)}</p>
              </div>
              <TrendingUp className="h-12 w-12 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Creditors</p>
                <p className="text-3xl font-bold text-red-600">${totalCreditors.toFixed(2)}</p>
              </div>
              <TrendingDown className="h-12 w-12 text-red-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Net Balance</p>
                <p className={`text-3xl font-bold ${netBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${Math.abs(netBalance).toFixed(2)}
                </p>
              </div>
              <DollarSign className="h-12 w-12 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Add Transaction Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Add New Entry</h2>
          <form onSubmit={addTransaction} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as 'debtor' | 'creditor' })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="debtor">Debtor (Money In)</option>
                  <option value="creditor">Creditor (Money Out)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Person or company name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Additional details..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <PlusCircle className="h-5 w-5" />
              Add Entry
            </button>
          </form>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('debtor')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              filter === 'debtor'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Debtors
          </button>
          <button
            onClick={() => setFilter('creditor')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              filter === 'creditor'
                ? 'bg-red-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Creditors
          </button>
        </div>

        {/* Transactions List */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Transaction History</h2>
          </div>

          {filteredTransactions.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p className="text-lg">No transactions yet. Add your first entry above!</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => (
                <div key={transaction.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          transaction.type === 'debtor'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {transaction.type === 'debtor' ? 'Debtor' : 'Creditor'}
                        </span>
                        <div className="flex items-center gap-2 text-gray-600">
                          <User className="h-4 w-4" />
                          <span className="font-semibold text-gray-900">{transaction.name}</span>
                        </div>
                      </div>

                      {transaction.description && (
                        <p className="text-sm text-gray-600 mb-2">{transaction.description}</p>
                      )}

                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="h-4 w-4" />
                        {new Date(transaction.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className={`text-2xl font-bold ${
                        transaction.type === 'debtor' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'debtor' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </span>
                      <button
                        onClick={() => deleteTransaction(transaction.id)}
                        className="text-red-500 hover:text-red-700 transition-colors p-2"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
