import React, { useMemo, useState } from 'react'
import {
  LayoutDashboard, ArrowLeftRight, ChartNoAxesCombined, Settings, Plus, Search,
  Bell, Sun, Moon, Wallet, TrendingUp, TrendingDown, PiggyBank, Menu, X,
  ArrowUpRight, ArrowDownLeft, CalendarDays, Download, Trash2, Sparkles
} from 'lucide-react'
import { format, subMonths } from 'date-fns'
import { initialTransactions } from './data/initialTransactions'
import { useLocalStorage } from './hooks/useLocalStorage'
import { currency, monthTransactions, summarize, categoryData, dailyData, monthlyData } from './utils/calculations'
import { exportCSV } from './utils/exportCSV'
import { ExpensePieChart, IncomeExpenseBarChart, DailyExpenseLineChart } from './components/Charts'
import TransactionForm from './components/TransactionForm'
import TransactionTable from './components/TransactionTable'

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'analytics', label: 'Analytics', icon: ChartNoAxesCombined },
  { id: 'settings', label: 'Settings', icon: Settings }
]
const allCategories = ['Food & Dining','Shopping','Transportation','Entertainment','Bills & Utilities','Healthcare','Education','Travel','Other','Salary','Freelance','Business','Investment','Gift']
const monthKey = format(new Date(), 'yyyy-MM')
const money = v => currency(v)

function SummaryCard({ title, value, note, icon: Icon, tone, trend }) {
  return <article className="summary-card"><div className="summary-top"><span>{title}</span><span className={`summary-icon ${tone}`}><Icon size={19}/></span></div><div className="summary-value">{money(value)}</div><div className="summary-bottom"><span className={`trend ${tone}`}><TrendingUp size={13}/>{trend}</span><span>{note}</span></div></article>
}
function ChartPanel({ title, subtitle, children, action }) {
  return <section className="panel chart-panel"><div className="panel-heading"><div><h3>{title}</h3><p>{subtitle}</p></div>{action}</div>{children}</section>
}
function App() {
  const [transactions, setTransactions] = useLocalStorage('expensa_transactions_v1', initialTransactions)
  const [theme, setTheme] = useLocalStorage('expensa_theme', 'dark')
  const [page, setPage] = useState('overview')
  const [month, setMonth] = useState(monthKey)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sort, setSort] = useState('newest')
  const [toast, setToast] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const selected = useMemo(() => monthTransactions(transactions, month), [transactions, month])
  const totals = useMemo(() => summarize(selected), [selected])
  const overall = useMemo(() => summarize(transactions), [transactions])
  const pieData = useMemo(() => categoryData(selected), [selected])
  const daily = useMemo(() => dailyData(selected, month), [selected, month])
  const monthly = useMemo(() => monthlyData(transactions, month), [transactions, month])
  const filtered = useMemo(() => {
    let rows = transactions.filter(t => t.date?.startsWith(month))
    if (search.trim()) rows = rows.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()))
    if (typeFilter !== 'all') rows = rows.filter(t => t.type === typeFilter)
    if (categoryFilter !== 'all') rows = rows.filter(t => t.category === categoryFilter)
    return [...rows].sort((a,b) => sort === 'newest' ? b.date.localeCompare(a.date) : sort === 'oldest' ? a.date.localeCompare(b.date) : sort === 'high' ? b.amount-a.amount : a.amount-b.amount)
  }, [transactions, month, search, typeFilter, categoryFilter, sort])

  const notify = message => { setToast(message); window.clearTimeout(window.__expensaToast); window.__expensaToast = window.setTimeout(() => setToast(''), 2800) }
  const addTransaction = item => { setTransactions(prev => [item, ...prev]); setShowForm(false); notify('Transaction saved successfully') }
  const removeTransaction = () => { setTransactions(prev => prev.filter(t => t.id !== deleteTarget.id)); setDeleteTarget(null); notify('Transaction deleted') }
  const changeMonth = offset => { const [y,m] = month.split('-').map(Number); setMonth(format(subMonths(new Date(y,m-1,1), -offset), 'yyyy-MM')) }
  const monthLabel = format(new Date(Number(month.slice(0,4)), Number(month.slice(5,7))-1, 1), 'MMMM yyyy')
  const currentPage = navItems.find(n => n.id === page)?.label || 'Overview'

  return <div className={`app-shell ${theme}`} data-theme={theme}>
    <aside className={`sidebar ${mobileOpen?'mobile-open':''}`}>
      <div className="brand"><div className="brand-mark"><Wallet size={20}/></div><div><b>EXPENSA</b><small>PERSONAL FINANCE</small></div><button className="mobile-close icon-btn" onClick={()=>setMobileOpen(false)}><X size={18}/></button></div>
      <div className="nav-caption">WORKSPACE</div>
      <nav>{navItems.map(({id,label,icon:Icon})=><button key={id} className={`nav-item ${page===id?'active':''}`} onClick={()=>{setPage(id);setMobileOpen(false)}}><Icon size={18}/><span>{label}</span>{id==='transactions'&&<span className="nav-count">{transactions.length}</span>}</button>)}</nav>
      <div className="sidebar-spacer"/>
      <div className="upgrade-card"><div className="upgrade-spark"><Sparkles size={17}/></div><b>Make every rupee count.</b><p>Small steps today, stronger finances tomorrow.</p><span>YOUR FINANCIAL JOURNEY</span></div>
      <div className="profile"><div className="avatar">PG</div><div className="profile-info"><b>Pritam Ghora</b><small>Personal account</small></div><span className="online-dot"/></div>
      <div className="sidebar-bottom"><span>EXPENSA v1.0.0</span><button className="theme-switch" onClick={()=>setTheme(theme==='dark'?'light':'dark')} title="Toggle theme">{theme==='dark'?<Sun size={15}/>:<Moon size={15}/>}<span>{theme==='dark'?'Light mode':'Dark mode'}</span></button></div>
    </aside>
    {mobileOpen&&<div className="mobile-scrim" onClick={()=>setMobileOpen(false)}/>}
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu icon-btn" onClick={()=>setMobileOpen(true)}><Menu size={20}/></button><div><div className="breadcrumb">Workspace <span>/</span> {currentPage}</div><h1>{currentPage}</h1></div></div>
        <div className="topbar-actions"><label className="month-select"><CalendarDays size={16}/><input aria-label="Select month" type="month" value={month} onChange={e=>setMonth(e.target.value)}/></label><button className="icon-btn notification" title="Notifications"><Bell size={18}/><i/></button><button className="btn btn-primary top-add" onClick={()=>setShowForm(true)}><Plus size={17}/> Add transaction</button></div>
      </header>
      <div className="content">
        {page==='overview'&&<>
          <section className="welcome-row"><div><div className="eyebrow">YOUR FINANCIAL SNAPSHOT</div><h2>Good afternoon, Pritam <span>✦</span></h2><p>Here's what's happening with your money this month.</p></div><div className="welcome-period"><span className="period-dot"/>{monthLabel}</div></section>
          <section className="summary-grid">
            <SummaryCard title="Total balance" value={overall.savings} note="Net across all records" icon={Wallet} tone="blue" trend="Your net position"/>
            <SummaryCard title="Monthly income" value={totals.income} note="Money coming in" icon={ArrowDownLeft} tone="green" trend="Income"/>
            <SummaryCard title="Monthly expenses" value={totals.expenses} note="Money going out" icon={ArrowUpRight} tone="rose" trend="Expenses"/>
            <SummaryCard title="Monthly savings" value={totals.savings} note={`${Math.max(0, totals.rate).toFixed(1)}% savings rate`} icon={PiggyBank} tone="violet" trend="Net savings"/>
          </section>
          <section className="dashboard-grid">
            <ChartPanel title="Income vs expenses" subtitle="Your cash flow over the last 6 months"><IncomeExpenseBarChart data={monthly}/></ChartPanel>
            <ChartPanel title="Spending by category" subtitle="Where your money went this month"><ExpensePieChart data={pieData}/></ChartPanel>
            <div className="wide-chart"><ChartPanel title="Daily spending trend" subtitle="A day-by-day view of your expenses"><DailyExpenseLineChart data={daily}/></ChartPanel></div>
            <section className="panel insight-panel"><div className="panel-heading"><div><h3>Monthly insights</h3><p>A quick read on your financial health</p></div><span className="insight-icon"><Sparkles size={17}/></span></div>
              <div className="insight-stat"><span>Net savings</span><b className={totals.savings>=0?'positive':'negative'}>{money(totals.savings)}</b></div>
              <div className="insight-stat"><span>Top spending category</span><b>{pieData[0]?.name || 'No data'}</b></div>
              <div className="insight-stat"><span>Transactions this month</span><b>{selected.length}</b></div>
              <div className="insight-note">{totals.savings>=0?'You are spending less than you earn. Keep building that momentum.':'Your expenses are higher than income this month. Review your spending categories.'}</div>
            </section>
          </section>
          <section className="section-heading"><div><h3>Recent transactions</h3><p>Your latest financial activity</p></div><button className="text-btn" onClick={()=>setPage('transactions')}>View all <ArrowUpRight size={15}/></button></section>
          <div className="panel recent-list">{[...selected].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(t=><div className="recent-row" key={t.id}><span className={`type-icon ${t.type}`}>{t.type==='income'?<ArrowDownLeft size={17}/>:<ArrowUpRight size={17}/>}</span><div className="recent-title"><b>{t.title}</b><small>{t.category} · {format(new Date(`${t.date}T12:00:00`),'dd MMM')}</small></div><b className={`recent-amount ${t.type}`}>{t.type==='income'?'+':'−'}{money(t.amount)}</b></div>)}{!selected.length&&<div className="empty-state"><h3>No activity yet</h3><p>Add your first transaction to see it here.</p></div>}</div>
        </>}
        {page==='transactions'&&<><section className="page-intro"><div><div className="eyebrow">MONEY IN. MONEY OUT.</div><h2>All transactions</h2><p>Review, search and manage your financial activity.</p></div><button className="btn btn-primary" onClick={()=>setShowForm(true)}><Plus size={17}/> Add transaction</button></section><TransactionTable transactions={filtered} search={search} setSearch={setSearch} typeFilter={typeFilter} setTypeFilter={setTypeFilter} categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter} sort={sort} setSort={setSort} onDelete={setDeleteTarget} onExport={()=>notify(exportCSV(transactions)?'CSV export downloaded':'No transactions to export')} categories={allCategories}/></>}
        {page==='analytics'&&<><section className="page-intro"><div><div className="eyebrow">UNDERSTAND YOUR HABITS</div><h2>Financial analytics</h2><p>Explore your income, spending patterns and daily activity.</p></div></section><section className="summary-grid analytics-summary"><SummaryCard title="Income" value={totals.income} note={monthLabel} icon={ArrowDownLeft} tone="green" trend="Selected month"/><SummaryCard title="Expenses" value={totals.expenses} note={monthLabel} icon={ArrowUpRight} tone="rose" trend="Selected month"/><SummaryCard title="Net savings" value={totals.savings} note={`${totals.rate.toFixed(1)}% of income`} icon={PiggyBank} tone="violet" trend="Selected month"/><SummaryCard title="Transactions" value={selected.length} note="Recorded this month" icon={ArrowLeftRight} tone="blue" trend="Activity"/></section><section className="dashboard-grid"><ChartPanel title="Spending by category" subtitle="Expense distribution for the selected month"><ExpensePieChart data={pieData}/></ChartPanel><ChartPanel title="Income vs expenses" subtitle="Six-month cash flow comparison"><IncomeExpenseBarChart data={monthly}/></ChartPanel><div className="wide-chart"><ChartPanel title="Daily expense trend" subtitle="Daily expense totals across the selected month"><DailyExpenseLineChart data={daily}/></ChartPanel></div></section></>}
        {page==='settings'&&<><section className="page-intro"><div><div className="eyebrow">PREFERENCES & DATA</div><h2>Settings</h2><p>Manage your EXPENSA experience and local data.</p></div></section><div className="settings-grid"><section className="panel setting-card"><div className="setting-icon"><Sun size={19}/></div><div><h3>Appearance</h3><p>Choose the visual theme that feels right for you.</p><button className="btn btn-outline" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={16}/>:<Moon size={16}/>} Switch to {theme==='dark'?'light':'dark'} mode</button></div></section><section className="panel setting-card"><div className="setting-icon"><Download size={19}/></div><div><h3>Export your data</h3><p>Download all transactions as a CSV spreadsheet.</p><button className="btn btn-outline" onClick={()=>notify(exportCSV(transactions)?'CSV export downloaded':'No transactions to export')}><Download size={16}/> Export CSV</button></div></section><section className="panel setting-card danger-setting"><div className="setting-icon"><Trash2 size={19}/></div><div><h3>Clear demo data</h3><p>Remove all currently stored transactions. This action cannot be undone.</p><button className="btn btn-danger" onClick={()=>setDeleteTarget({id:'__all__',title:'all transactions'})}>Clear all transactions</button></div></section><section className="panel setting-card"><div className="setting-icon"><Wallet size={19}/></div><div><h3>About EXPENSA</h3><p>Take control of your money. Your data stays in this browser and is never sent to a server.</p><span className="version-tag">VERSION 1.0.0 · LOCAL-FIRST</span></div></section></div></>}
        <footer className="footer"><span>© 2026 EXPENSA. Built for better money habits.</span><span>Made with clarity <span className="footer-heart">♥</span></span></footer>
      </div>
    </main>
    {showForm&&<TransactionForm onClose={()=>setShowForm(false)} onSave={addTransaction}/>}
    {deleteTarget&&<div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&setDeleteTarget(null)}><section className="confirm-modal"><div className="confirm-icon"><Trash2 size={22}/></div><h2>{deleteTarget.id==='__all__'?'Clear all transactions?':'Delete transaction?'}</h2><p>{deleteTarget.id==='__all__'?'This will permanently remove all transaction data stored in this browser.':'Are you sure you want to delete “'+deleteTarget.title+'”? This action cannot be undone.'}</p><div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setDeleteTarget(null)}>Cancel</button><button className="btn btn-danger" onClick={()=>{if(deleteTarget.id==='__all__'){setTransactions([]);setDeleteTarget(null);notify('All transactions cleared')}else removeTransaction()}}>{deleteTarget.id==='__all__'?'Clear data':'Delete transaction'}</button></div></section></div>}
    {toast&&<div className="toast"><span className="toast-check">✓</span>{toast}</div>}
  </div>
}
export default App
