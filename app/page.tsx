'use client';
import React, { useState, useEffect, useRef } from 'react';
function useSaved<T>(key: string, initial: T) {
    const [data, set] = useState(initial);
    const [ready, mark] = useState(false);
    useEffect(() => { try {
        const raw = localStorage.getItem(key);
        if (raw)
            set(JSON.parse(raw));
    }
    catch { } mark(true); }, [key]);
    useEffect(() => { if (ready)
        try {
            localStorage.setItem(key, JSON.stringify(data));
        }
        catch { } }, [ready, key, data]);
    return [data, set] as const;
}
const cash = (n: number) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
const categories = ['Home', 'Food', 'Travel', 'Leisure'];
const today = () => new Date().toISOString().slice(0, 10);
type Entry = {
    id: string;
    date: string;
    category: string;
    name: string;
    cents: number;
};
export default function App() {
    const [month, setMonth] = useState(''), [date, day] = useState(''), [entries, set] = useSaved<Entry[]>('mint-3', []), [budgets, change] = useSaved<Record<string, number>>('mint-limits', {}), [amount, value] = useState(''), [name, text] = useState(''), [category, cat] = useState('Food');
    useEffect(() => { day(today()); setMonth(today().slice(0, 7)); }, []);
    const list = entries.filter(t => t.date.startsWith(month)), total = list.reduce((s, t) => s + t.cents, 0), budget = budgets[month] ?? 200000;
    function seed() { const samples = ['Rent', 'Groceries', 'Rail pass', 'Cinema', 'Market'].map((name, i) => ({ id: crypto.randomUUID(), name, category: categories[[0, 1, 2, 3, 1][i]], date: month + '-01', cents: [87000, 18550, 9760, 4500, 5230][i] })); set([...samples, ...entries]); }
    return <main>
<header>
<strong>Mint Ledger</strong>
<input aria-label="Reporting month" type="month" value={month} style={{ maxWidth: 200 }} onChange={e => { if (e.target.value) {
        setMonth(e.target.value);
        day(e.target.value + '-01');
    } }}/>
</header>
<h1>Monthly spending</h1>
<form onSubmit={e => { e.preventDefault(); if (!name.trim())
        return; set([{ id: crypto.randomUUID(), date, name: name.trim(), category, cents: Math.round(+amount * 100) }, ...entries]); text(''); value(''); setMonth(date.slice(0, 7)); }}>
<input aria-label="Expense" placeholder="Expense name" value={name} required maxLength={40} onChange={e => text(e.target.value)}/>
<input aria-label="Amount" type="number" required min=".01" max="10000000" step=".01" placeholder="Amount (USD)" value={amount} onChange={e => value(e.target.value)}/>
<select aria-label="Category" value={category} onChange={e => cat(e.target.value)}>{categories.map(c => <option key={c}>{c}</option>)}</select>
<input aria-label="Date" type="date" value={date} required onChange={e => day(e.target.value)}/>
<button className="primary">Add expense</button>
</form>
    <div className="split">
<article>
<div className="row">
<div>
<small>Spent</small>
<div className="big">{cash(total / 100)}</div>
</div>
<label>Monthly limit (USD)<input key={month} type="number" min="0" max="10000000" step=".01" defaultValue={budget / 100} onChange={e => { if (e.target.value && e.target.validity.valid)
        change({ ...budgets, [month]: Math.round(+e.target.value * 100) }); }} onBlur={e => e.target.value = String(budget / 100)}/></label>
</div>
<div className="track">
<i style={{ width: (budget ? Math.min(total / budget * 100, 100) : total ? 100 : 0) + '%', background: total > budget ? '#c25242' : '' }}/>
</div>
    <p>{cash(Math.abs(budget - total) / 100)} {total > budget ? 'over budget' : 'remaining'}</p>
<h2>Transactions</h2>{!list.length && <button onClick={seed}>Load example expenses</button>}{list.map(t => <div key={t.id} className="row line">
<div style={{ overflowWrap: 'anywhere' }}>
<b>{t.name}</b>
<br />
<small>{t.category} · {t.date}</small>
</div>
<b>{cash(t.cents / 100)}</b>
<button onClick={() => set(entries.filter(x => x.id !== t.id))}>Delete</button>
</div>)}</article>
    <aside>
<h2>By category</h2>{categories.map((c, i) => { const sum = list.filter(t => t.category === c).reduce((s, t) => s + t.cents, 0); return <div key={c}>
<div className="row">{c}<b>{cash(sum / 100)}</b>
</div>
<div className="track">
<i style={{ width: (total ? 100 * sum / total : 0) + '%', background: ['#166453', '#dc8648', '#8270c4', '#498bac'][i] }}/>
</div>
</div>; })}</aside>
</div>
</main>;
}
