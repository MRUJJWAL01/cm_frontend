import {useCallback,useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {Eye,Plus,Search,ShoppingBag,X} from 'lucide-react';
import api from '../services/api';
import {dateTime,errorMessage,idOf,money} from '../utils/format';
import {Badge,ErrorState,PageHeader} from '../components/UI';
import DataTable from '../components/DataTable';

const ORDER_STATUSES=['PENDING','CONFIRMED','PREPARING','READY','COMPLETED','CANCELLED'];

export default function OrdersPage(){
  const [rows,setRows]=useState([]);
  const [loading,setLoading]=useState(true);
  const [q,setQ]=useState('');
  const [status,setStatus]=useState('');
  const [error,setError]=useState('');

  const load=useCallback(async()=>{
    setLoading(true);
    try{
      const response=await api.get('/orders',{params:{...(q.trim()&&{q:q.trim()}),...(status&&{status})}});
      setRows(response.data?.data?.orders||[]);
      setError('');
    }catch(err){setError(errorMessage(err));}
    finally{setLoading(false);}
  },[q,status]);

  useEffect(()=>{const timer=setTimeout(load,250);return()=>clearTimeout(timer);},[load]);

  const clearFilters=()=>{setQ('');setStatus('');};
  const hasFilters=Boolean(q||status);
  const columns=[
    {key:'orderNo',label:'Order No',render:row=><div className="order-number"><ShoppingBag size={15}/><strong>{row.orderNo||'—'}</strong></div>},
    {key:'member',label:'Member / Customer',render:row=><div className="order-member"><strong>{row.member?.name||'—'}</strong>{row.member?.email&&<span>{row.member.email}</span>}</div>},
    {key:'items',label:'Items',render:row=><div className="order-items"><strong>{row.items?.length||0}</strong><span>{(row.items?.length||0)===1?'item':'items'}</span></div>},
    {key:'total',label:'Total',render:row=><strong className="order-total">{money(row.total)}</strong>},
    {key:'paymentStatus',label:'Payment Status',render:row=><Badge>{row.paymentStatus}</Badge>},
    {key:'status',label:'Order Status',render:row=><Badge>{row.status}</Badge>},
    {key:'createdAt',label:'Created',render:row=><span className="order-created">{dateTime(row.createdAt)}</span>},
    {key:'actions',label:'Actions',render:row=><Link className="btn btn-compact order-view" to={`/orders/${idOf(row)}`} aria-label={`View order ${row.orderNo||''}`}><Eye size={15}/>View</Link>}
  ];

  return <>
    <PageHeader title="Orders" description="Create, process and collect payment for canteen orders." actions={<Link className="btn btn-primary" to="/orders/new"><Plus size={17}/>Create Order</Link>}/>
    <section className="card table-card orders-card">
      <div className="card-head orders-card-head"><div><span className="section-kicker">Order Management</span><h2>All Orders</h2><p>Search by order number and filter by the exact backend order status.</p></div>{!loading&&!error&&<span className="record-count">{rows.length} {rows.length===1?'order':'orders'}</span>}</div>
      <div className="table-toolbar orders-toolbar">
        <div className="search-box"><Search size={17}/><input aria-label="Search orders" placeholder="Search order number" value={q} onChange={e=>setQ(e.target.value)}/>{q&&<button type="button" className="search-clear" onClick={()=>setQ('')} aria-label="Clear search"><X size={14}/></button>}</div>
        <div className="filter-group"><div className="filter-control"><select aria-label="Filter by order status" value={status} onChange={e=>setStatus(e.target.value)}><option value="">All order statuses</option>{ORDER_STATUSES.map(value=><option key={value} value={value}>{value}</option>)}</select></div>{hasFilters&&<button className="btn btn-compact" type="button" onClick={clearFilters}>Clear filters</button>}</div>
      </div>
      {error?<ErrorState message={error} onRetry={load}/>:<DataTable columns={columns} rows={rows} loading={loading} emptyTitle={hasFilters?'No matching orders':'No orders yet'}/>} 
    </section>
  </>;
}
