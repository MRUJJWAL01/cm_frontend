import {createElement,useCallback,useEffect,useState} from 'react';
import {BookOpen,Boxes,Flame,IndianRupee,RefreshCw,ShoppingCart,WalletCards} from 'lucide-react';
import api from '../services/api';
import {errorMessage,money} from '../utils/format';
import {ErrorState,Loading,PageHeader} from '../components/UI';

const logs=console;
const today=()=>new Date().toISOString().slice(0,10);
const monthStart=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-01`};
const paisaToRupees=value=>Number(value||0)/100;

export default function DayBookPage(){
  const [filters,setFilters]=useState({from:monthStart(),to:today()});
  const [applied,setApplied]=useState({from:monthStart(),to:today()});
  const [data,setData]=useState(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');

  const load=useCallback(async()=>{
    setLoading(true);
    setError('');
    logs.info('Loading Day Book',{from:applied.from,to:applied.to});
    try{
      const response=await api.get('/reports/day-book',{params:{from:applied.from,to:applied.to}});
      setData(response.data.data);
      logs.info('Day Book loaded',{rows:response.data.data?.rows?.length||0});
    }catch(requestError){
      const message=errorMessage(requestError);
      logs.error('Day Book failed',{message});
      setError(message);
    }finally{
      setLoading(false);
    }
  },[applied.from,applied.to]);

  useEffect(()=>{load()},[load]);

  if(loading&&!data)return <Loading label="Loading Day Book…"/>;
  if(error&&!data)return <ErrorState message={error} onRetry={load}/>;

  const summary=data?.summary||{};
  const rows=data?.rows||[];

  const applyFilters=event=>{
    event.preventDefault();
    logs.info('Applying Day Book filters',filters);
    if(filters.from>filters.to){
      logs.error('Invalid Day Book filter range',filters);
      setError('From date cannot be after To date.');
      return;
    }
    setApplied({...filters});
  };

  return <>
    <PageHeader title="Day Book" description="Daily consolidated receipts, manual expenses, gas expenses, unpaid purchases and consumption cost." actions={<button className="btn" onClick={load} disabled={loading}><RefreshCw size={16}/>{loading?'Refreshing…':'Refresh'}</button>}/>
    <section className="card report-filter-card">
      <form className="report-filter" onSubmit={applyFilters}>
        <div className="report-filter-title"><BookOpen size={18}/><div><strong>Day Book period</strong><span>Choose the operational date range.</span></div></div>
        <label><span>From</span><input type="date" value={filters.from} onChange={event=>setFilters(value=>({...value,from:event.target.value}))}/></label>
        <label><span>To</span><input type="date" value={filters.to} onChange={event=>setFilters(value=>({...value,to:event.target.value}))}/></label>
        <button className="btn btn-primary">Apply</button>
      </form>
    </section>
    {error&&<div className="alert error">{error}</div>}
    <div className="metrics-grid compact-metrics report-metrics">
      <Metric icon={IndianRupee} label="Total Sales / Receipts" value={money(paisaToRupees(summary.sales))} meta={`Cash ${money(paisaToRupees(summary.cash))} · BTC ${money(paisaToRupees(summary.billToCompany))} · STC ${money(paisaToRupees(summary.stc))}`}/>
      <Metric icon={WalletCards} label="Manual Expenses" value={money(summary.manualExpenses)} meta="Actual Day Book expense entries"/>
      <Metric icon={Flame} label="Gas Expense" value={money(summary.gasExpense)} meta="Gas inward amount"/>
      <Metric icon={ShoppingCart} label="Unpaid Purchases" value={money(summary.unpaidPurchases)} meta={`${money(summary.purchaseValue)} purchase value`}/>
      <Metric icon={IndianRupee} label="Net Position" value={money(paisaToRupees(summary.netCashPosition))} meta="Sales minus manual and gas expenses"/>
      <Metric icon={Boxes} label="Consumption Cost" value={money(summary.consumptionCost)} meta="Operational stock cost"/>
    </div>
    <section className="card table-wrap">
      <div className="card-head"><span className="section-kicker">Daily register</span><h2>Receipts and expenses</h2><p>{data?.accountingNote}</p></div>
      <table>
        <thead><tr><th>Date</th><th>Cash / Employee</th><th>BTC</th><th>STC (Monthly Payment)</th><th>Total Sales</th><th>Manual Expenses</th><th>Gas Expense</th><th>Purchase Value</th><th>Unpaid Purchase</th><th>Net Position</th><th>Consumption Cost*</th></tr></thead>
        <tbody>{rows.map(row=><tr key={row.date}><td><strong>{row.date}</strong></td><td>{money(paisaToRupees(row.cash))}</td><td>{money(paisaToRupees(row.billToCompany))}</td><td>{money(paisaToRupees(row.stc))}</td><td><strong>{money(paisaToRupees(row.sales))}</strong></td><td><ExpenseCell row={row}/></td><td>{money(row.gasExpense)}</td><td>{money(row.purchaseValue)}</td><td>{money(row.unpaidPurchases)}</td><td><strong>{money(paisaToRupees(row.netCashPosition))}</strong></td><td>{money(row.consumptionCost)}</td></tr>)}</tbody>
      </table>
      {!rows.length&&<div className="report-empty">No Day Book activity for this period.</div>}
      <p className="muted section-space">* Consumption Cost is an operational stock-cost view. Unpaid Purchase is the balance due on purchases in the selected date range.</p>
    </section>
  </>;
}

function ExpenseCell({row}){
  return <div><strong>{money(row.manualExpenses)}</strong>{row.expenses?.length>0&&<div className="muted">{row.expenses.map((expense,index)=><span key={index}>{index?' · ':''}{expense.category}: {money(expense.amount)}</span>)}</div>}</div>;
}

function Metric({icon,label,value,meta}){
  return <div className="card metric-card report-metric"><div className="metric-head"><span>{label}</span><span className="metric-icon">{createElement(icon)}</span></div><strong className="metric-value">{value}</strong><span className="metric-meta">{meta}</span></div>;
}
