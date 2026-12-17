import React, { useState } from 'react'
import { X } from 'lucide-react'

const expenseCategories = ['Food & Dining','Shopping','Transportation','Entertainment','Bills & Utilities','Healthcare','Education','Travel','Other']
const incomeCategories = ['Salary','Freelance','Business','Investment','Gift','Other']
const blank = { type: 'expense', title: '', amount: '', category: 'Food & Dining', date: new Date().toISOString().slice(0,10), method: 'UPI', description: '' }

export default function TransactionForm({ onClose, onSave }) {
  const [form, setForm] = useState(blank)
  const [error, setError] = useState('')
  const categories = form.type === 'expense' ? expenseCategories : incomeCategories
  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }))
  const submit = e => {
    e.preventDefault()
    if (!form.title.trim()) return setError('Please enter a transaction title.')
    if (!form.amount || Number(form.amount) <= 0) return setError('Amount must be greater than zero.')
    if (!form.date) return setError('Please select a date.')
    onSave({ ...form, title: form.title.trim(), amount: Number(form.amount), id: crypto.randomUUID() })
  }
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-head"><div><span className="eyebrow">YOUR MONEY, YOUR CONTROL</span><h2 id="modal-title">Add transaction</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={19}/></button></div>
      <form onSubmit={submit} className="transaction-form">
        <div className="segmented"><button type="button" className={form.type==='expense'?'active':''} onClick={()=>{update('type','expense');update('category','Food & Dining')}}>Expense</button><button type="button" className={form.type==='income'?'active':''} onClick={()=>{update('type','income');update('category','Salary')}}>Income</button></div>
        <label>Transaction title<input autoFocus value={form.title} onChange={e=>update('title',e.target.value)} placeholder="e.g. Monthly groceries" /></label>
        <div className="form-grid">
          <label>Amount (₹)<input type="number" min="0.01" step="0.01" value={form.amount} onChange={e=>update('amount',e.target.value)} placeholder="0.00" /></label>
          <label>Category<select value={form.category} onChange={e=>update('category',e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
          <label>Date<input type="date" value={form.date} onChange={e=>update('date',e.target.value)} /></label>
          <label>Payment method<select value={form.method} onChange={e=>update('method',e.target.value)}>{['UPI','Card','Cash','Bank transfer','Net banking','Other'].map(m=><option key={m}>{m}</option>)}</select></label>
        </div>
        <label>Description <span className="optional">Optional</span><textarea rows="2" value={form.description} onChange={e=>update('description',e.target.value)} placeholder="Add a note..." /></label>
        {error && <p className="form-error">{error}</p>}
        <div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" type="submit">Save transaction</button></div>
      </form>
    </section>
  </div>
}
