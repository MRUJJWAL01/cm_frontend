import {useEffect,useMemo,useState} from 'react';
import {CalendarDays,RefreshCw} from 'lucide-react';
import api from '../services/api';
import {ErrorState,Loading,PageHeader} from '../components/UI';
import {errorMessage} from '../utils/format';
const today=()=>new Date().toISOString().slice(0,10);
const qty=(v,u)=>`${Number(v||0).toLocaleString('en-IN',{maximumFractionDigits:3})} ${u||''}`;
export default function DailyClosingPage(){
 const [date,setDate]=useState(today()),[items,setItems]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
 const load=async()=>{setLoading(true);setError('');try{const r=await api.get('/ingredients/stock-history',{params:{date}});setItems(r.data?.data?.items||[])}catch(e){setError(errorMessage(e))}finally{setLoading(false)}};
 useEffect(()=>{load()},[date]);
 const active=useMemo(()=>items.filter(x=>[x.opening,x.received,x.consumption,x.adjustments,x.closing].some(v=>Number(v)!==0)),[items]);
 return <><PageHeader title="Daily Closing" description="Day-wise kitchen stock summary. Opening and closing quantities are calculated automatically from stock movements." actions={<button className="btn" onClick={load}><RefreshCw size={16}/>Refresh</button>}/><section className="panel"><div className="table-toolbar"><label className="filter-control"><CalendarDays size={16}/><span className="sr-only">Closing date</span><input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><span className="record-count">{active.length} items with movement or balance</span></div>{error?<ErrorState message={error} onRetry={load}/>:loading?<Loading label="Loading daily closing…"/>:<div className="table-shell"><table><thead><tr><th>Stock Item</th><th>Opening</th><th>Received</th><th>Consumed</th><th>Adjustment</th><th>Closing</th></tr></thead><tbody>{active.length?active.map(x=><tr key={x.id}><td><strong>{x.name}</strong></td><td>{qty(x.opening,x.baseUnit)}</td><td>{qty(x.received,x.baseUnit)}</td><td>{qty(x.consumption,x.baseUnit)}</td><td>{Number(x.adjustments)>0?'+':''}{qty(x.adjustments,x.baseUnit)}</td><td><strong>{qty(x.closing,x.baseUnit)}</strong></td></tr>):<tr><td colSpan="6" className="empty-cell">No stock balance or movement for this date.</td></tr>}</tbody></table></div>}<p className="muted-note">Closing = Opening + Received − Consumed ± Adjustment. Each date is calculated from the stock history, so viewing an older date never overwrites later records.</p></section></>;
}
