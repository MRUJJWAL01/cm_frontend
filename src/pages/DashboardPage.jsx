import {createElement,useCallback,useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {AlertTriangle,ArrowRight,Boxes,CalendarDays,Flame,IndianRupee,NotebookTabs,ShoppingCart,TrendingDown,TrendingUp,WalletCards} from 'lucide-react';
import api from '../services/api';
import {errorMessage,money} from '../utils/format';
import {ErrorState,Loading,PageHeader} from '../components/UI';
import {useCanteen} from '../context/CanteenContext';

const logs=console;
const reportLink=(date,tab)=>`/reports?from=${encodeURIComponent(date)}&to=${encodeURIComponent(date)}&tab=${encodeURIComponent(tab)}`;
const amount=value=>Number(value||0);
const today=()=>new Date().toISOString().slice(0,10);

export default function DashboardPage(){
  const {ready:canteenReady,activeCanteenId}=useCanteen();
  const [selectedDate,setSelectedDate]=useState(today()),[appliedDate,setAppliedDate]=useState(today()),[data,setData]=useState(null),[error,setError]=useState('');
  const load=useCallback(async()=>{if(!activeCanteenId)return;setError('');logs.info('Loading dashboard',{activeCanteenId,date:appliedDate});try{const response=await api.get('/reports/dashboard',{params:{date:appliedDate}});setData(response.data.data);logs.info('Dashboard loaded',{date:response.data.data?.today})}catch(requestError){const message=errorMessage(requestError);logs.error('Dashboard load failed',{message});setError(message)}},[activeCanteenId,appliedDate]);
  useEffect(()=>{setData(null);if(canteenReady&&activeCanteenId)load()},[canteenReady,activeCanteenId,load]);
  if(!canteenReady)return <Loading label="Loading canteen..."/>;
  if(!activeCanteenId)return <ErrorState message="No active canteen is available for this account."/>;
  if(error)return <ErrorState message={error} onRetry={load}/>;
  if(!data)return <Loading/>;

  const summary=data.summary||{},reportDate=data.today;
  const totals={sales:amount(summary.todaySales)/100,cash:amount(summary.cashSales)/100,upi:amount(summary.upiSales)/100,company:amount(summary.billToCompanySales)/100,stc:amount(summary.stcSales)/100,expenses:amount(summary.todayExpenses),gas:amount(summary.todayGasExpense),purchases:amount(summary.todayPurchases),unpaidPurchases:amount(summary.todayUnpaidPurchases),consumption:amount(summary.todayConsumptionCost),stockItems:amount(summary.currentStockItems),lowStock:amount(summary.lowStock),stockValue:amount(summary.stockValue)};
  const net=totals.sales-totals.expenses-totals.gas-totals.consumption;
  const profitTone=net>=0?'positive':'negative';
  const kpis=[
    {label:'Today Sales',value:money(totals.sales),icon:IndianRupee,to:reportLink(reportDate,'Daily Sales'),detail:'Sales breakdown'},
    {label:'Net Profit / Loss',value:money(net),icon:net>=0?TrendingUp:TrendingDown,to:reportLink(reportDate,'Daily Closing'),detail:net>=0?'Profit today':'Loss today',tone:profitTone},
    {label:'Manual Expenses',value:money(totals.expenses),icon:WalletCards,to:reportLink(reportDate,'Daily Expenses'),detail:'Expense entries'},
    {label:'Gas Expense',value:money(totals.gas),icon:Flame,to:reportLink(reportDate,'Gas Details'),detail:'Gas inward expense'},
    {label:'Purchases',value:money(totals.purchases),icon:ShoppingCart,to:reportLink(reportDate,'Purchases'),detail:'Purchase receipts'},
    {label:'Unpaid Purchases',value:money(totals.unpaidPurchases),icon:WalletCards,to:reportLink(reportDate,'Purchases'),detail:'Purchase due balance',tone:totals.unpaidPurchases>0?'negative':''},
    {label:'Total Stock Value',value:money(totals.stockValue),icon:Boxes,to:`/kitchen-stock?date=${encodeURIComponent(reportDate)}`,detail:'Current inventory value'},
    {label:'Consumption Cost',value:money(totals.consumption),icon:NotebookTabs,to:reportLink(reportDate,'Daily Consumption'),detail:'Consumption details'},
    {label:'Low Stock',value:totals.lowStock,icon:AlertTriangle,to:`/kitchen-stock?date=${encodeURIComponent(reportDate)}`,detail:'Stock attention'},
  ];
  const revenueBars=[{label:'Cash',value:totals.cash,tone:'success'},{label:'UPI',value:totals.upi,tone:'primary'},{label:'BTC',value:totals.company,tone:'primary'},{label:'STC (Monthly Payment)',value:totals.stc,tone:'warning'}];
  const costBars=[{label:'Consumption',value:totals.consumption,tone:'primary'},{label:'Gas',value:totals.gas,tone:'warning'},{label:'Purchases',value:totals.purchases,tone:'warning'},{label:'Manual Exp.',value:totals.expenses,tone:'critical'}];
  const stockHealthy=Math.max(0,totals.stockItems-totals.lowStock);
  const stockBars=[{label:'Healthy',value:stockHealthy,display:`${stockHealthy} items`,tone:'success'},{label:'Low stock',value:totals.lowStock,display:`${totals.lowStock} items`,tone:'critical'}];

  const applyDate=event=>{event.preventDefault();logs.info('Applying dashboard date',{date:selectedDate});setAppliedDate(selectedDate)};
  return <main className="dashboard-modern"><PageHeader title="Dashboard" description={`${data.canteen?.name||'Current canteen'} · ${reportDate}`} actions={<form className="dashboard-date-filter" onSubmit={applyDate}><CalendarDays size={16}/><input aria-label="Dashboard date" type="date" value={selectedDate} onChange={e=>setSelectedDate(e.target.value)} required/><button className="btn btn-primary">Apply</button></form>}/><div className="metrics-grid dashboard-kpi-grid">{kpis.map(metric=><Metric key={metric.label} {...metric}/>)}</div><section className="dashboard-analytics-grid"><ChartCard title="Revenue Mix" caption="Cash, UPI, BTC and monthly payment" total={money(totals.sales)} bars={revenueBars} link={reportLink(reportDate,'Daily Sales')} linkText="Open sales report"/><ChartCard title="Cost Split" caption="Operating cost for selected day" total={money(totals.expenses+totals.gas+totals.purchases+totals.consumption)} bars={costBars} link={reportLink(reportDate,'Daily Closing')} linkText="Review day book"/><ChartCard title="Stock Position" caption="Current stock exceptions" total={`${totals.stockItems} items`} bars={stockBars} link={`/kitchen-stock?date=${encodeURIComponent(reportDate)}`} linkText="Open current stock" kicker={null}/></section><section className="dashboard-profit-card card"><div><span className="section-kicker">Financial Pulse</span><h2>{net>=0?'Profit trend is positive':'Loss needs attention'}</h2><p>Net is calculated from selected date sales minus manual expenses, gas expense and consumption cost. Unpaid purchases are shown separately as pending dues.</p></div><div className={`dashboard-profit-number ${profitTone}`}><span>Net Profit / Loss</span><strong>{money(net)}</strong></div></section></main>;
}

function Metric({label,value,icon,to,detail,tone}){return <Link className={`card metric-card metric-card-link ${tone?`metric-${tone}`:''}`} to={to} aria-label={`${label}: ${value}. ${detail}`}><div className="metric-head"><span>{label}</span>{createElement(icon,{size:19,'aria-hidden':true})}</div><strong className="metric-value">{value}</strong><span className="metric-link-copy">{detail}<ArrowRight size={14} aria-hidden="true"/></span></Link>}
function ChartCard({title,caption,total,bars,link,linkText,kicker='Analytics'}){const max=Math.max(1,...bars.map(bar=>amount(bar.value)));return <section className="card dashboard-chart-card"><div className="chart-card-head"><div>{kicker&&<span className="section-kicker">{kicker}</span>}<h2>{title}</h2><p>{caption}</p></div><strong>{total}</strong></div><div className="dashboard-bars">{bars.map(bar=><div className="dashboard-bar-row" key={bar.label}><span>{bar.label}</span><div><i className={`bar-${bar.tone}`} style={{width:`${Math.max(4,(amount(bar.value)/max)*100)}%`}}/></div><strong>{bar.display??(typeof bar.value==='number'?money(bar.value):bar.value)}</strong></div>)}</div><Link className="text-link" to={link}>{linkText}<ArrowRight size={15}/></Link></section>}


