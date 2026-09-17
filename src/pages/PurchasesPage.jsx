import {useCallback,useEffect,useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import {Eye,Plus,RefreshCw,Search} from 'lucide-react';
import api from '../services/api';
import DataTable from '../components/DataTable';
import {Badge,ErrorState,PageHeader} from '../components/UI';
import {formatCurrency,formatDate} from '../utils/format';
import {useAuth} from '../context/AuthContext';

const logs=console;const PAGE_SIZES=[10,25,50];
const message=e=>e?.response?.data?.message||e?.message||'Unable to load purchases';

export default function PurchasesPage(){
 const {user}=useAuth();const canCreate=['MASTER_ADMIN','ADMIN','CANTEEN_MANAGER'].includes(user?.role);
 const [rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[query,setQuery]=useState(''),[status,setStatus]=useState(''),[page,setPage]=useState(1),[pageSize,setPageSize]=useState(10);
 const load=useCallback(async()=>{setLoading(true);setError('');logs.info('Loading purchases');try{const r=await api.get('/purchases');const purchases=r.data?.data?.purchases||[];setRows(purchases);logs.info('Purchases loaded',{count:purchases.length})}catch(e){const msg=message(e);logs.error('Purchases load failed',{message:msg});setError(msg)}finally{setLoading(false)}},[]);
 useEffect(()=>{load()},[load]);
 const filtered=useMemo(()=>filterRows(rows,query,status),[rows,query,status]);
 const totalPages=Math.max(1,Math.ceil(filtered.length/pageSize)),safePage=Math.min(page,totalPages);
 const visible=useMemo(()=>filtered.slice((safePage-1)*pageSize,safePage*pageSize).map((r,i)=>({...r,rowIndex:(safePage-1)*pageSize+i+1})),[filtered,safePage,pageSize]);
 useEffect(()=>{setPage(1)},[query,status,pageSize]);
 useEffect(()=>{if(page>totalPages)setPage(totalPages)},[page,totalPages]);
 const columns=[{key:'rowIndex',label:'#'},{key:'purchaseNo',label:'Purchase No.'},{key:'supplier',label:'Supplier',render:r=>r.supplier?.company||r.supplier?.name||'-'},{key:'items',label:'Items',render:r=>r.items?.length||0},{key:'total',label:'Total',render:r=>formatCurrency(r.total)},{key:'status',label:'Status',render:r=><Badge>{r.status}</Badge>},{key:'purchaseDate',label:'Purchase Date',render:r=>formatDate(r.purchaseDate)},{key:'actions',label:'Actions',render:r=><Link className="btn btn-sm" to={`/purchases/${r.id}`}><Eye size={15}/>View</Link>}];
 return <><PageHeader title="Purchases" actions={<><button className="btn" onClick={load} disabled={loading}><RefreshCw size={16}/>{loading?'Refreshing...':'Refresh'}</button>{canCreate&&<Link className="btn btn-primary" to="/purchases/new"><Plus size={16}/>New Purchase</Link>}</>}/><section className="panel operational-register"><div className="stock-filter-grid register-filter-grid"><label className="stock-search"><span>Search</span><div><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Purchase no, supplier or status"/>{query&&<button type="button" className="stock-search-clear" aria-label="Clear search" onClick={()=>setQuery('')}>×</button>}</div></label><label><span>Status</span><select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option><option value="COMPLETED">Completed</option><option value="CANCELLED">Cancelled</option></select></label><label><span>Rows</span><select value={pageSize} onChange={e=>setPageSize(Number(e.target.value))}>{PAGE_SIZES.map(x=><option key={x} value={x}>{x}</option>)}</select></label><span className="record-count">{filtered.length} records</span></div>{error?<ErrorState message={error} onRetry={load}/>:<><DataTable columns={columns} rows={visible} loading={loading} emptyTitle="No purchases found"/><Pagination page={safePage} totalPages={totalPages} total={filtered.length} pageSize={pageSize} onPage={setPage}/></>}</section></>;
}
function filterRows(rows,query,status){const q=query.trim().toLowerCase();return rows.filter(r=>(!status||r.status===status)&&(!q||[r.purchaseNo,r.supplier?.company,r.supplier?.name,r.status,r.invoiceNo].some(v=>String(v||'').toLowerCase().includes(q))))}
function Pagination({page,totalPages,total,pageSize,onPage}){const start=total?((page-1)*pageSize)+1:0,end=Math.min(total,page*pageSize);return <div className="table-pagination current-stock-pagination"><span>{start}-{end} of {total}</span><div><button type="button" className="btn" disabled={page<=1} onClick={()=>onPage(page-1)}>Previous</button><span className="page-indicator">Page {page} of {totalPages}</span><button type="button" className="btn" disabled={page>=totalPages} onClick={()=>onPage(page+1)}>Next</button></div></div>}
