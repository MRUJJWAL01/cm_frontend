import {useCallback,useEffect,useState} from 'react';
import {History,RefreshCw} from 'lucide-react';
import api from '../services/api';
import {dateTime,errorMessage,idOf} from '../utils/format';
import {PageHeader,Badge,ErrorState} from '../components/UI';
import DataTable from '../components/DataTable';

const n=v=>Number(v||0);
export default function StockLedgerPage(){
  const [rows,setRows]=useState([]); const [foods,setFoods]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState('');
  const [filters,setFilters]=useState({food:'',type:'',referenceType:''});
  const load=useCallback(async()=>{setLoading(true);try{const params={limit:100};Object.entries(filters).forEach(([k,v])=>{if(v)params[k]=v});const [ledgerRes,foodsRes]=await Promise.all([api.get('/inventory/ledger',{params}),api.get('/foods',{params:{status:'ACTIVE'}})]);setRows(ledgerRes.data.data.entries||[]);setFoods(foodsRes.data.data.foods||[]);setError('')}catch(e){setError(errorMessage(e))}finally{setLoading(false)}},[filters]);
  useEffect(()=>{load()},[load]);
  const cols=[
    {key:'createdAt',label:'Movement date / time',render:r=>dateTime(r.createdAt)},
    {key:'food',label:'Food',render:r=><strong>{r.food?.name||'—'}</strong>},
    {key:'type',label:'Movement type',render:r=><Badge>{r.type||'—'}</Badge>},
    {key:'quantity',label:'Quantity',render:r=><strong className={n(r.quantity)<0?'negative':'positive'}>{n(r.quantity)>0?'+':''}{n(r.quantity).toLocaleString('en-IN',{maximumFractionDigits:3})}</strong>},
    {key:'balanceAfter',label:'Resulting balance',render:r=>n(r.balanceAfter).toLocaleString('en-IN',{maximumFractionDigits:3})},
    {key:'reference',label:'Reference',render:r=>r.referenceType?(<div className="ledger-reference"><strong>{r.referenceType}</strong><span>{r.referenceId||'—'}</span></div>):'—'},
    {key:'note',label:'Notes',render:r=>r.note||'—'}
  ];
  return <><PageHeader title="Stock Ledger" description="Read-only history of persisted inventory movements and resulting balances." actions={<button className="btn" onClick={load} disabled={loading}><RefreshCw size={16}/>{loading?'Refreshing…':'Refresh'}</button>}/>
    <div className="card table-card"><div className="card-head split"><div><h2><History size={18}/> Stock history</h2><p>Historical entries come directly from the inventory ledger API and cannot be edited here.</p></div></div>
      <div className="toolbar ledger-toolbar"><select value={filters.food} onChange={e=>setFilters({...filters,food:e.target.value})}><option value="">All foods</option>{foods.map(f=><option key={idOf(f)} value={idOf(f)}>{f.name}</option>)}</select><input value={filters.type} onChange={e=>setFilters({...filters,type:e.target.value})} placeholder="Movement type (optional)"/><input value={filters.referenceType} onChange={e=>setFilters({...filters,referenceType:e.target.value})} placeholder="Reference type (optional)"/><button className="btn" onClick={()=>setFilters({food:'',type:'',referenceType:''})}>Clear</button></div>
      {error?<ErrorState message={error} onRetry={load}/>:<DataTable columns={cols} rows={rows} loading={loading} emptyTitle="No stock movements found"/>}
    </div></>;
}
