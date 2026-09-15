import {useCallback,useEffect,useMemo,useState} from 'react';
import {BarChart3,CalendarDays,RefreshCw,ShoppingBag,Users,UtensilsCrossed,Warehouse} from 'lucide-react';
import api from '../services/api';
import {money,errorMessage} from '../utils/format';
import {PageHeader,ErrorState,Loading,Badge} from '../components/UI';
import DataTable from '../components/DataTable';

const idOf=x=>x?.id||'';
const reportParams=filters=>Object.fromEntries(Object.entries(filters).filter(([,value])=>value));

export default function ReportsPage(){
  const [filters,setFilters]=useState({from:'',to:''});
  const [applied,setApplied]=useState({from:'',to:''});
  const [dash,setDash]=useState(null);
  const [sales,setSales]=useState([]);
  const [foods,setFoods]=useState([]);
  const [inv,setInv]=useState(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');

  const load=useCallback(async()=>{
    setLoading(true);setError('');
    try{
      const params=reportParams(applied);
      // Backend supports from/to on these period-based report endpoints. Inventory is a current snapshot.
      const [dashboardResponse,salesResponse,foodsResponse,inventoryResponse]=await Promise.all([
        api.get('/reports/dashboard',{params}),
        api.get('/reports/sales',{params}),
        api.get('/reports/top-foods',{params}),
        api.get('/reports/inventory')
      ]);
      setDash(dashboardResponse.data.data);
      setSales(salesResponse.data.data.rows||[]);
      setFoods(foodsResponse.data.data.foods||[]);
      setInv(inventoryResponse.data.data);
    }catch(e){setError(errorMessage(e))}finally{setLoading(false)}
  },[applied]);

  useEffect(()=>{load()},[load]);
  const apply=e=>{e.preventDefault();if(filters.from&&filters.to&&filters.from>filters.to){setError('From date cannot be after To date.');return}setApplied({...filters})};
  const reset=()=>{setFilters({from:'',to:''});setApplied({from:'',to:''})};
  const maxRevenue=useMemo(()=>Math.max(...sales.map(row=>Number(row.revenue)||0),1),[sales]);

  if(loading&&!dash)return <Loading label="Loading business reports…"/>;
  if(error&&!dash)return <ErrorState message={error} onRetry={load}/>;

  const summary=dash?.summary||{};
  const cols=[
    {key:'date',label:'Date'},
    {key:'orders',label:'Orders'},
    {key:'revenue',label:'Revenue',render:r=><strong>{money(r.revenue)}</strong>},
    {key:'tax',label:'Tax',render:r=>money(r.tax)},
    {key:'discount',label:'Discount',render:r=>money(r.discount)}
  ];

  return <>
    <PageHeader title="Reports" description="PostgreSQL-backed sales, order and inventory reporting for the Phase-1 canteen workflow." actions={<button className="btn" onClick={load} disabled={loading}><RefreshCw size={16}/>{loading?'Refreshing…':'Refresh'}</button>}/>

    <section className="card report-filter-card">
      <form className="report-filter" onSubmit={apply}>
        <div className="report-filter-title"><CalendarDays size={18}/><div><strong>Report period</strong><span>Leave blank to use the backend default period.</span></div></div>
        <label><span>From</span><input type="date" value={filters.from} onChange={e=>setFilters(v=>({...v,from:e.target.value}))}/></label>
        <label><span>To</span><input type="date" value={filters.to} onChange={e=>setFilters(v=>({...v,to:e.target.value}))}/></label>
        <div className="button-cluster"><button type="button" className="btn" onClick={reset} disabled={loading}>Reset</button><button className="btn btn-primary" disabled={loading}>Apply</button></div>
      </form>
      {error&&<div className="report-inline-error" role="alert">{error}</div>}
    </section>

    <div className="metrics-grid metrics-four compact-metrics report-metrics">
      <Metric icon={<BarChart3/>} label="Revenue" value={money(summary.revenue)} meta="Order value in report period"/>
      <Metric icon={<ShoppingBag/>} label="Orders" value={summary.orders??0} meta={`${summary.completed??0} completed · ${summary.cancelled??0} cancelled`}/>
      <Metric icon={<Users/>} label="Members" value={summary.members??0} meta="Current registered members"/>
      <Metric icon={<UtensilsCrossed/>} label="Active foods" value={summary.activeFoods??0} meta="Currently active menu items"/>
    </div>

    <div className="two-column report-grid">
      <section className="card">
        <div className="card-head split"><div><span className="section-kicker">Sales</span><h2>Sales trend</h2><p>Revenue returned by the real sales report API.</p></div></div>
        {sales.length?<div className="report-sales-chart" aria-label="Sales revenue trend">{sales.map(row=><div className="report-sales-bar" key={row.date} title={`${row.date}: ${money(row.revenue)}`}><span>{money(row.revenue)}</span><div><i style={{height:`${Math.max(4,(Number(row.revenue)||0)/maxRevenue*100)}%`}}/></div><small>{row.date}</small></div>)}</div>:<ReportEmpty text="No sales data exists for this report period."/>}
      </section>
      <section className="card">
        <div className="card-head"><span className="section-kicker">Menu performance</span><h2>Top foods</h2><p>Quantity and sales from persisted order items.</p></div>
        <div className="rank-list">{foods.length?foods.map((food,index)=><div key={idOf(food)||`${food.name}-${index}`}><span className="rank">{index+1}</span><div><strong>{food.name}</strong><span>{Number(food.quantity||0)} sold</span></div><b>{money(food.sales)}</b></div>):<ReportEmpty text="No sold foods for this period."/>}</div>
      </section>
    </div>

    <div className="two-column report-grid report-lower-grid">
      <section className="card table-card"><div className="card-head"><span className="section-kicker">Daily breakdown</span><h2>Daily sales</h2><p>Orders, revenue, tax and discount reported by the backend.</p></div><DataTable columns={cols} rows={sales}/></section>
      <section className="card">
        <div className="card-head"><span className="section-kicker">Inventory snapshot</span><h2>Stock health</h2><p>Current inventory state; it is not altered by the report date filter.</p></div>
        <div className="report-stock-summary"><div><Warehouse size={18}/><span>Inventory value</span><strong>{money(inv?.stockValue)}</strong></div><div><span>Total units</span><strong>{Number(inv?.totalUnits||0)}</strong></div><div><span>Low stock</span><strong>{inv?.lowStock?.length||0}</strong></div></div>
        <div className="rank-list report-low-stock">{inv?.lowStock?.length?inv.lowStock.slice(0,6).map(row=><div key={idOf(row)}><Badge>LOW STOCK</Badge><div><strong>{row.food?.name||'Food'}</strong><span>{Number(row.quantity||0)} {row.unit||''} remaining · reorder {Number(row.reorderLevel||0)} {row.unit||''}</span></div></div>):<ReportEmpty text="No low-stock items right now."/>}</div>
      </section>
    </div>
  </>;
}

function Metric({icon,label,value,meta}){return <div className="card metric-card report-metric"><div className="metric-head"><span>{label}</span><span className="metric-icon">{icon}</span></div><strong className="metric-value">{value}</strong><span className="metric-meta">{meta}</span></div>}
function ReportEmpty({text}){return <div className="report-empty"><span>{text}</span></div>}
