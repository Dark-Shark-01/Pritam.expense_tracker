import React from 'react'
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line
} from 'recharts'
import { currency } from '../utils/calculations'

const COLORS = ['#4f8cff', '#10b981', '#f59e0b', '#f43f5e', '#a78bfa', '#06b6d4', '#fb923c', '#94a3b8', '#e879f9']
const moneyTick = v => v >= 1000 ? `₹${Math.round(v / 1000)}k` : `₹${v}`

export function ExpensePieChart({ data }) {
  return <div className="chart-wrap">
    {data.length ? <ResponsiveContainer width="100%" height={270}>
      <PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={70} outerRadius={100} paddingAngle={3}>
        {data.map((entry, i) => <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />)}
      </Pie><Tooltip formatter={v => currency(v)} contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--panel)' }} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 11, color: 'var(--muted)' }} />
      </PieChart>
    </ResponsiveContainer> : <div className="chart-empty">No expense data for this month yet.</div>}
  </div>
}
export function IncomeExpenseBarChart({ data }) {
  return <div className="chart-wrap"><ResponsiveContainer width="100%" height={270}>
    <BarChart data={data} barGap={8}><CartesianGrid stroke="var(--grid)" vertical={false} />
      <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
      <YAxis tickFormatter={moneyTick} tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 10 }} />
      <Tooltip formatter={v => currency(v)} contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--panel)' }} />
      <Bar dataKey="Income" fill="#10b981" radius={[5,5,0,0]} />
      <Bar dataKey="Expenses" fill="#f43f5e" radius={[5,5,0,0]} />
    </BarChart>
  </ResponsiveContainer></div>
}
export function DailyExpenseLineChart({ data }) {
  return <div className="chart-wrap"><ResponsiveContainer width="100%" height={270}>
    <LineChart data={data}><CartesianGrid stroke="var(--grid)" vertical={false} />
      <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 10 }} interval={4} />
      <YAxis tickFormatter={moneyTick} tickLine={false} axisLine={false} tick={{ fill: 'var(--muted)', fontSize: 10 }} />
      <Tooltip formatter={v => currency(v)} labelFormatter={v => `Day ${v}`} contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', background: 'var(--panel)' }} />
      <Line type="monotone" dataKey="amount" name="Expenses" stroke="#4f8cff" strokeWidth={3} dot={{ r: 3, fill: '#4f8cff' }} activeDot={{ r: 6 }} />
    </LineChart>
  </ResponsiveContainer></div>
}
