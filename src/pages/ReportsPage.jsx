import {createElement,useCallback,useEffect,useMemo,useState} from 'react';import {useSearchParams} from 'react-router-dom';
import {BarChart3,Boxes,CalendarDays,Download,Flame,IndianRupee,RefreshCw,Search,ShoppingCart,TrendingDown,TrendingUp,WalletCards} from 'lucide-react';
import api from '../services/api';import {money,errorMessage} from '../utils/format';import {PageHeader,ErrorState,Loading} from '../components/UI';import DataTable from '../components/DataTable';import {useAuth} from '../context/AuthContext';import {useToast} from '../context/ToastContext';

const logs=console;
const tabs=['Daily Closing','Stock Movement','Purchases','Supplier Purchases','Gas Details','Daily Consumption','Daily Sales','Daily Expenses','Stock Adjustments'];
const num=v=>Number(v||0); const qty=v=>num(v).toLocaleString(undefined,{maximumFractionDigits:3});
const common=[{key:'date',label:'Date'}];

export default function ReportsPage(){
 const {user}=useAuth(),push=useToast(),[searchParams]=useSearchParams();
 const admin=['ADMIN','MASTER_ADMIN'].includes(user?.role);
 const today=new Date().toISOString().slice(0,10),month=`${today.slice(0,8)}01`;
 const requestedFrom=searchParams.get('from')||month,requestedTo=searchParams.get('to')||today,requestedTab=searchParams.get('tab');
 const initialFilters={from:requestedFrom,to:requestedTo,scope:'selected'};
 const [filters,setFilters]=useState(initialFilters),[applied,setApplied]=useState(initialFilters),[data,setData]=useState(null),[active,setActive]=useState(tabs.includes(requestedTab)?requestedTab:tabs[0]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[exporting,setExporting]=useState(''),[query,setQuery]=useState(''),[page,setPage]=useState(1),[pageSize,setPageSize]=useState(10);

 const load=useCallback(async()=>{
  setLoading(true);setError('');logs.info('Loading operational reports',{from:applied.from,to:applied.to,scope:applied.scope});
  try{const r=await api.get('/reports/operational',{params:{from:applied.from,to:applied.to,...(admin&&applied.scope==='all'?{scope:'all'}:{})}});setData(r.data.data);logs.info('Operational reports loaded',{scope:r.data.data?.scope})}
  catch(e){const message=errorMessage(e);logs.error('Operational reports load failed',{message});setError(message)}
  finally{setLoading(false)}
 },[applied,admin]);
 useEffect(()=>{load()},[load]);

 const download=async type=>{
  setExporting(type);logs.info('Downloading operational report export',{type,from:applied.from,to:applied.to});
  try{const response=await api.get('/reports/operational/export',{params:{from:applied.from,to:applied.to,type},responseType:'blob'});const disposition=response.headers['content-disposition']||'';const fileName=disposition.match(/filename="?([^";]+)"?/i)?.[1]||`${type}-${applied.from}-to-${applied.to}.xlsx`;const url=URL.createObjectURL(response.data);const anchor=document.createElement('a');anchor.href=url;anchor.download=fileName;document.body.appendChild(anchor);anchor.click();anchor.remove();URL.revokeObjectURL(url);logs.info('Operational report export downloaded',{type,fileName});push('Excel export downloaded','success')}
  catch(e){let message=errorMessage(e);if(e.response?.data instanceof Blob){try{const body=JSON.parse(await e.response.data.text());message=body.message||message}catch(parseError){logs.error('Operational report export error blob parse failed',{type,message:errorMessage(parseError)})}}logs.error('Operational report export failed',{type,message});push(message,'error')}
  finally{setExporting('')}
 };

 const applyFilters=e=>{e.preventDefault();logs.info('Applying report filters',filters);if(filters.from>filters.to){logs.error('Invalid report filter range',filters);setError('From date cannot be after To date.');return}setPage(1);setApplied({...filters})};
 const cfg=useMemo(()=>reportConfig(data||{}),[data]),current=cfg[active]||{rows:[],cols:[]};
 const searchedRows=useMemo(()=>filterRows(current.rows,query),[current.rows,query]);
 const totalPages=Math.max(1,Math.ceil(searchedRows.length/pageSize)),safePage=Math.min(page,totalPages);
 const visibleRows=useMemo(()=>searchedRows.slice((safePage-1)*pageSize,safePage*pageSize),[searchedRows,safePage,pageSize]);
 useEffect(()=>{setPage(1)},[active,query,pageSize]);
 useEffect(()=>{if(page>totalPages)setPage(totalPages)},[page,totalPages]);

 if(loading&&!data)return <Loading label="Loading reports..."/>;
 if(error&&!data)return <ErrorState message={error} onRetry={load}/>;
 const s=data?.summary||{},salesRupees=num(s.sales)/100,netProfit=salesRupees-num(s.manualExpenses)-num(s.gasExpense)-num(s.consumptionCost);
 return <>
  <PageHeader title="Operational Reports" description="Canteen reports based on daily sales, purchases, kitchen stock, consumption, gas and expenses." actions={<><button className="btn" onClick={load} disabled={loading}><RefreshCw size={16}/>{loading?'Refreshing...':'Refresh'}</button><button className="btn" onClick={()=>download('daily_sales_expense')} disabled={Boolean(exporting)}><Download size={16}/>{exporting==='daily_sales_expense'?'Preparing...':'Sales & Expense Excel'}</button><button className="btn btn-primary" onClick={()=>download('stock_consumption')} disabled={Boolean(exporting)}><Download size={16}/>{exporting==='stock_consumption'?'Preparing...':'Stock Consumption Excel'}</button></>}/>
  <section className="card report-filter-card"><form className="report-filter" onSubmit={applyFilters}><div className="report-filter-title"><CalendarDays size={18}/><div><strong>Report period</strong><span>Choose the dates you want to review.</span></div></div><label><span>From</span><input required type="date" value={filters.from} onChange={e=>setFilters(v=>({...v,from:e.target.value}))}/></label><label><span>To</span><input required type="date" value={filters.to} onChange={e=>setFilters(v=>({...v,to:e.target.value}))}/></label>{admin&&<label><span>Canteens</span><select value={filters.scope} onChange={e=>setFilters(v=>({...v,scope:e.target.value}))}><option value="selected">Selected canteen</option><option value="all">All canteens</option></select></label>}<button className="btn btn-primary report-apply-btn" disabled={loading}>Apply</button></form></section>
  {error&&<div className="alert alert-error">{error}</div>}
    <div className="metrics-grid compact-metrics report-metrics"><Metric icon={BarChart3} label="Sales" value={money(salesRupees)} meta={`${money(num(s.cashSales)/100)} cash - ${money(num(s.billToCompany)/100)} company`}/><Metric icon={netProfit>=0?TrendingUp:TrendingDown} label="Net Profit / Loss" value={money(netProfit)} meta="Sales - manual expenses - gas - consumption cost" tone={netProfit>=0?'positive':'negative'}/><Metric icon={WalletCards} label="Manual Expenses" value={money(s.manualExpenses)} meta="Used in Day Book totals"/><Metric icon={Flame} label="Gas Expense" value={money(s.gasExpense)} meta="Gas inward amount"/><Metric icon={ShoppingCart} label="Purchases" value={money(s.purchases)} meta={`${money(s.unpaidPurchases)} unpaid`}/><Metric icon={WalletCards} label="Unpaid Purchases" value={money(s.unpaidPurchases)} meta="Open purchase due" tone={num(s.unpaidPurchases)>0?'negative':''}/><Metric icon={Boxes} label="Total Stock Value" value={money(s.stockValue)} meta="Current inventory value"/><Metric icon={IndianRupee} label="Consumption Cost" value={money(s.consumptionCost)} meta="Operational cost from consumed stock"/></div>
  <section className="card section-space report-results-card"><div className="report-tabbar">{tabs.map(t=><button key={t} type="button" className={`btn ${active===t?'btn-primary':''}`} onClick={()=>setActive(t)}>{t}</button>)}</div><div className="card-head report-results-head"><div><span className="section-kicker">{data?.scope==='ALL_CANTEENS'?'All canteens':'Selected canteen'}</span><h2>{active}</h2>{active==='Daily Expenses'&&<p>Manual expenses only. Consumption cost is reported separately to avoid double-counting.</p>}</div><span className="record-count">{searchedRows.length} records</span></div><div className="report-table-toolbar"><div className="search-box report-search"><Search size={17}/><input aria-label={`Search ${active}`} placeholder={`Search ${active.toLowerCase()}`} value={query} onChange={e=>setQuery(e.target.value)}/></div><label className="report-page-size"><span>Rows</span><select value={pageSize} onChange={e=>setPageSize(Number(e.target.value))}><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option></select></label></div><DataTable columns={current.cols} rows={visibleRows} emptyTitle="No report rows found"/><Pagination page={safePage} totalPages={totalPages} total={searchedRows.length} pageSize={pageSize} onPage={setPage}/></section>
 </>;
}

function Metric({icon:Icon,label,value,meta,tone}){return <div className={`card metric-card report-metric ${tone?`metric-${tone}`:''}`}><div className="metric-head"><span>{label}</span><span className="metric-icon">{createElement(Icon,{size:16})}</span></div><strong className="metric-value">{value}</strong><span className="metric-meta">{meta}</span></div>}
function filterRows(rows,query){const q=query.trim().toLowerCase();if(!q)return rows;return rows.filter(row=>Object.values(row||{}).some(value=>String(value??'').toLowerCase().includes(q)))}
function Pagination({page,totalPages,total,pageSize,onPage}){const start=total?((page-1)*pageSize)+1:0,end=Math.min(total,page*pageSize);return <div className="report-pagination"><span>{start}-{end} of {total}</span><div><button type="button" className="btn" disabled={page<=1} onClick={()=>onPage(page-1)}>Previous</button><button type="button" className="btn" disabled={page>=totalPages} onClick={()=>onPage(page+1)}>Next</button></div></div>}

function reportConfig(d){const can={key:'canteenName',label:'Canteen'};const withCan=cols=>d.scope==='ALL_CANTEENS'?[...common,can,...cols]:[...common,...cols];return {
 'Daily Closing':{rows:d.closing||[],cols:withCan([{key:'itemName',label:'Item'},{key:'opening',label:'Opening',render:r=>qty(r.opening)},{key:'received',label:'Received',render:r=>qty(r.received)},{key:'consumed',label:'Consumed',render:r=>qty(r.consumed)},{key:'adjustment',label:'Adjustment',render:r=>qty(r.adjustment)},{key:'closing',label:'Closing',render:r=><strong>{qty(r.closing)} {r.unit}</strong>}])},
 'Stock Movement':{rows:d.stockMovements||[],cols:withCan([{key:'itemName',label:'Item'},{key:'type',label:'Movement'},{key:'quantity',label:'Quantity',render:r=>`${qty(r.quantity)} ${r.unit||''}`},{key:'note',label:'Reference / Notes'}])},
 'Purchases':{rows:d.purchases||[],cols:withCan([{key:'purchaseNo',label:'Purchase No.'},{key:'supplier',label:'Supplier'},{key:'invoiceNo',label:'Invoice No.'},{key:'total',label:'Grand Total',render:r=>money(r.total)},{key:'amountPaid',label:'Paid',render:r=>money(r.amountPaid)},{key:'balanceDue',label:'Due',render:r=>money(r.balanceDue)},{key:'status',label:'Status'}])},
 'Supplier Purchases':{rows:d.supplierPurchases||[],cols:[{key:'supplier',label:'Supplier'},{key:'purchases',label:'Purchases'},{key:'total',label:'Purchase Value',render:r=>money(r.total)},{key:'balanceDue',label:'Balance Due',render:r=>money(r.balanceDue)}]},
 'Gas Details':{rows:d.gas||[],cols:withCan([{key:'direction',label:'Movement'},{key:'quantity',label:'Quantity',render:r=>`${qty(r.quantity)} ${r.unit||''}`},{key:'rate',label:'Rate',render:r=>money(r.rate)},{key:'amount',label:'Amount',render:r=>money(r.amount)},{key:'reference',label:'Reference'}])},
 'Daily Consumption':{rows:d.consumption||[],cols:withCan([{key:'itemName',label:'Item'},{key:'rate',label:'Rate',render:r=>money(r.rate)},{key:'aQty',label:'A Qty',render:r=>qty(r.aQty)},{key:'aAmount',label:'A Amount',render:r=>money(r.aAmount)},{key:'bQty',label:'B Qty',render:r=>qty(r.bQty)},{key:'bAmount',label:'B Amount',render:r=>money(r.bAmount)},{key:'cQty',label:'C Qty',render:r=>qty(r.cQty)},{key:'cAmount',label:'C Amount',render:r=>money(r.cAmount)},{key:'totalQty',label:'Total Qty',render:r=>qty(r.totalQty)},{key:'totalAmount',label:'Total Cost',render:r=><strong>{money(r.totalAmount)}</strong>}])},
 'Daily Sales':{rows:d.sales||[],cols:withCan([{key:'category',label:'Category'},{key:'rate',label:'Rate',render:r=>r.rate==null?'-':money(num(r.rate)/100)},{key:'quantity',label:'Qty',render:r=>r.quantity==null?'-':qty(r.quantity)},{key:'amount',label:'Amount',render:r=>money(num(r.amount)/100)},{key:'channel',label:'Payment Mode',render:r=>r.channel==='BILL_TO_COMPANY'?'BTC':r.channel==='STC'?'STC (Monthly Payment)':r.channel==='OTHER'?'Other':r.channel==='UPI'?'UPI':'Cash'}])},
 'Daily Expenses':{rows:d.expenses||[],cols:withCan([{key:'category',label:'Category'},{key:'amount',label:'Amount',render:r=>money(r.amount)},{key:'paymentMode',label:'Payment Mode'},{key:'reference',label:'Reference'},{key:'status',label:'Status'}])},
 'Stock Adjustments':{rows:d.adjustments||[],cols:withCan([{key:'itemName',label:'Item'},{key:'direction',label:'Direction'},{key:'quantity',label:'Quantity',render:r=>`${qty(r.quantity)} ${r.unit||''}`},{key:'reason',label:'Reason'},{key:'notes',label:'Notes'}])}
}}
