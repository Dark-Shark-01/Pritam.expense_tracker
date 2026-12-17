import Papa from 'papaparse'
import { format } from 'date-fns'

export function exportCSV(transactions) {
  if (!transactions.length) return false
  const rows = transactions.map(t => ({
    'Transaction ID': t.id, Title: t.title, Type: t.type, Category: t.category,
    Amount: t.amount, Date: t.date, 'Payment Method': t.method, Description: t.description || ''
  }))
  const csv = Papa.unparse(rows)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `expensa-transactions-${format(new Date(), 'yyyy-MM-dd')}.csv`
  document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url)
  return true
}
