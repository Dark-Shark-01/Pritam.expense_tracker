import React from 'react'
import { ArrowDownLeft, ArrowUpRight, Trash2, Search, Download, SlidersHorizontal } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { currency } from '../utils/calculations'

export default function TransactionTable({ transactions, search, setSearch, typeFilter, setTypeFilter, categoryFilter, setCategoryFilter, sort, setSort, onDelete, onExport, categories }) {
  return <section className="panel table-panel">
    <div className="table-toolbar">
      <div className="searchbox"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search transactions..." /></div>
      <div className="filters">
        <select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}><option value="all">All types</option><option value="income">Income</option><option value="expense">Expense</option></select>
        <select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)}><option value="all">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select>
        <select value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="high">Highest amount</option><option value="low">Lowest amount</option></select>
        <button className="btn btn-outline export-btn" onClick={onExport}><Download size={15}/> Export CSV</button>
      </div>
    </div>
    <div className="table-scroll"><table><thead><tr><th>Transaction</th><th>Category</th><th>Date</th><th>Payment</th><th>Type</th><th className="align-right">Amount</th><th></th></tr></thead>
      <tbody>{transactions.map(t=><tr key={t.id}>
        <td><div className="transaction-name"><span className={`type-icon ${t.type}`} >{t.type==='income'?<ArrowDownLeft size={16}/>:<ArrowUpRight size={16}/>}</span><span><strong>{t.title}</strong><small>{t.description || '—'}</small></span></div></td>
        <td><span className="category-pill">{t.category}</span></td><td>{t.date ? format(parseISO(t.date),'dd MMM yyyy') : '—'}</td><td>{t.method}</td>
        <td><span className={`type-label ${t.type}`}>{t.type}</span></td><td className={`align-right amount ${t.type}`}>{t.type==='income'?'+':'−'}{currency(t.amount)}</td>
        <td><button className="delete-btn" title="Delete transaction" aria-label={`Delete ${t.title}`} onClick={()=>onDelete(t)}><Trash2 size={15}/></button></td>
      </tr>)}</tbody></table>
      {!transactions.length && <div className="empty-state"><div className="empty-icon"><SlidersHorizontal size={22}/></div><h3>No transactions found</h3><p>Try changing your filters or add a new transaction.</p></div>}
    </div>
    <div className="table-footer"><span>Showing <b>{transactions.length}</b> transactions</span><span>All amounts in INR</span></div>
  </section>
}
