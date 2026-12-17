import { eachDayOfInterval, endOfMonth, format, startOfMonth } from 'date-fns'

export const currency = value => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
}).format(Number(value || 0))

export function monthTransactions(transactions, month) {
  return transactions.filter(t => t.date?.slice(0, 7) === month)
}
export function summarize(transactions) {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
  return { income, expenses, savings: income - expenses, rate: income ? ((income - expenses) / income) * 100 : 0 }
}
export function categoryData(transactions) {
  const map = {}
  transactions.filter(t => t.type === 'expense').forEach(t => { map[t.category] = (map[t.category] || 0) + Number(t.amount) })
  return Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)
}
export function dailyData(transactions, month) {
  const [year, m] = month.split('-').map(Number)
  const start = startOfMonth(new Date(year, m - 1, 1))
  return eachDayOfInterval({ start, end: endOfMonth(start) }).map(day => {
    const date = format(day, 'yyyy-MM-dd')
    return { day: format(day, 'd'), amount: transactions.filter(t => t.type === 'expense' && t.date === date).reduce((s, t) => s + Number(t.amount), 0) }
  })
}
export function monthlyData(transactions, month) {
  const [year, m] = month.split('-').map(Number)
  return Array.from({ length: 6 }, (_, i) => {
    const date = new Date(year, m - 1 - (5 - i), 1)
    const key = format(date, 'yyyy-MM')
    const rows = monthTransactions(transactions, key)
    return { month: format(date, 'MMM'), Income: summarize(rows).income, Expenses: summarize(rows).expenses }
  })
}
