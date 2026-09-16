import {useCallback,useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {Plus,RefreshCw,Eye} from 'lucide-react';
import api from '../services/api';
import DataTable from '../components/DataTable';
import {Badge,ErrorState,PageHeader} from '../components/UI';
import {formatCurrency,formatDate} from '../utils/format';
import {useAuth} from '../context/AuthContext';

const message=e=>e?.response?.data?.message||e?.message||'Unable to load purchases';
export default function PurchasesPage(){
 const {user}=useAuth(); const canCreate=['MASTER_ADMIN','ADMIN'].includes(user?.role);
 const [rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
 const load=useCallback(async()=>{setLoading(true);setError('');try{const r=await api.get('/purchases');setRows(r.data?.data?.purchases||[])}catch(e){setError(message(e))}finally{setLoading(false)}},[]);
 useEffect(()=>{load()},[load]);
 const columns=[
  {key:'purchaseNo',label:'Purchase No.'},{key:'supplier',label:'Supplier',render:r=>r.supplier?.company||r.supplier?.name||'—'},
  {key:'purchaseType',label:'Type',render:r=>(r.purchaseType||'OTHER').replaceAll('_',' ')},{key:'invoiceNo',label:'Bill No.',render:r=>r.invoiceNo||'—'},{key:'items',label:'Items',render:r=>r.items?.length||0},{key:'total',label:'Total',render:r=>formatCurrency(r.total)},
  {key:'status',label:'Status',render:r=><Badge>{r.status}</Badge>},{key:'purchaseDate',label:'Purchase Date',render:r=>formatDate(r.purchaseDate)},
  {key:'actions',label:'Actions',render:r=><Link className="btn btn-sm" to={`/purchases/${r.id}`}><Eye size={15}/>View</Link>}
 ];
 return <><PageHeader title="Purchases" description="Supplier bills and daily purchase entries." actions={<><button className="btn" onClick={load}><RefreshCw size={16}/>Refresh</button>{canCreate&&<Link className="btn btn-primary" to="/purchases/new"><Plus size={16}/>New Purchase</Link>}</>}/><section className="panel"><div className="panel-head"><div><h2>Purchase bills</h2><p>Supplier purchase history</p></div><span className="record-count">{rows.length} records</span></div>{error?<ErrorState message={error} onRetry={load}/>:<DataTable columns={columns} rows={rows} loading={loading} emptyTitle="No purchases found"/>}</section></>;
}
