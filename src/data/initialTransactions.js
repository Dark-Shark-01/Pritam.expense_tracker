import { subDays, format } from 'date-fns'

const today = new Date()
const item = (days, title, type, category, amount, method, description = '') => ({
  id: crypto.randomUUID(), title, type, category, amount, date: format(subDays(today, days), 'yyyy-MM-dd'),
  method, description
})

export const initialTransactions = [
  item(0, 'Monthly salary', 'income', 'Salary', 68500, 'Bank transfer', 'Monthly salary credit'),
  item(1, 'Grocery run', 'expense', 'Food & Dining', 2480, 'UPI'),
  item(2, 'Freelance website', 'income', 'Freelance', 12500, 'Bank transfer'),
  item(3, 'Electricity bill', 'expense', 'Bills & Utilities', 1860, 'UPI'),
  item(4, 'Metro & cab', 'expense', 'Transportation', 740, 'UPI'),
  item(5, 'Dinner with friends', 'expense', 'Food & Dining', 1650, 'Card'),
  item(7, 'Streaming subscription', 'expense', 'Entertainment', 499, 'Card'),
  item(9, 'Online course', 'expense', 'Education', 2199, 'UPI'),
  item(11, 'Client project bonus', 'income', 'Business', 8500, 'Bank transfer'),
  item(13, 'New sneakers', 'expense', 'Shopping', 3299, 'Card'),
  item(16, 'Pharmacy', 'expense', 'Healthcare', 680, 'UPI'),
  item(19, 'Weekend getaway', 'expense', 'Travel', 4200, 'Card'),
  item(22, 'Consulting payment', 'income', 'Freelance', 6000, 'Bank transfer'),
  item(25, 'Coffee & snacks', 'expense', 'Food & Dining', 560, 'Cash')
]
