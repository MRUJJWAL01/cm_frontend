import {useEffect,useRef,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowLeft,CheckCircle2,Clock3,CreditCard,ReceiptText,UserRound,XCircle} from 'lucide-react';
import {ordersApi,paymentsApi} from '../services/domainApi';
import {money,dateTime,errorMessage,idOf} from '../utils/format';
import {PageHeader,Badge,Loading,ErrorState,Modal,Field,Confirm} from '../components/UI';
import {useToast} from '../context/ToastContext';
import {useAuth} from '../context/AuthContext';

// Mirrors the backend transition map exactly. Do not add UI-only transitions here.
const logs=console;
const transitions={
  PENDING:['CONFIRMED','CANCELLED'],
  CONFIRMED:['PREPARING','CANCELLED'],
  PREPARING:['READY','CANCELLED'],
  READY:['COMPLETED','CANCELLED'],
  COMPLETED:[],
  CANCELLED:[]
};
const progressLabel={CONFIRMED:'Confirm Order',PREPARING:'Start Preparing',READY:'Mark Ready',COMPLETED:'Complete Order'};
const operationalRoles=new Set(['MASTER_ADMIN','ADMIN','CANTEEN_MANAGER','STAFF']);
const statusSteps=['PENDING','CONFIRMED','PREPARING','READY','COMPLETED'];
const paymentMethods=['CASH','UPI','CARD','WALLET','ONLINE'];

export default function OrderDetailPage(){
  const {id}=useParams();
  const {user}=useAuth();
  const toast=useToast();
  const [order,setOrder]=useState(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  const [payment,setPayment]=useState(false);
  const [payForm,setPayForm]=useState({method:'CASH',transactionId:''});
  const [busy,setBusy]=useState(false);
  const paymentSubmitting=useRef(false);
  const [paymentError,setPaymentError]=useState('');
  const [lastPayment,setLastPayment]=useState(null);
  const [cancelOpen,setCancelOpen]=useState(false);

  const load=async()=>{
    setLoading(true);
    try{const r=await ordersApi.get(id);setOrder(r.data.data.order);setError('')}
    catch(e){setError(errorMessage(e))}
    finally{setLoading(false)}
  };
  useEffect(()=>{load()},[id]);

  const updateStatus=async status=>{
    if(busy||!transitions[order?.status]?.includes(status))return;
    setBusy(true);
    try{
      const r=await ordersApi.updateStatus(id,status);
      setOrder(r.data.data.order);
      setCancelOpen(false);
      toast(`Order moved to ${status}`);
    }catch(e){toast(errorMessage(e),'error')}
    finally{setBusy(false)}
  };

  const refreshPaymentState=async()=>{
    const [orderResult,paymentsResult]=await Promise.allSettled([
      ordersApi.get(id),
      paymentsApi.list({order:id})
    ]);
    if(orderResult.status==='fulfilled')setOrder(orderResult.value.data.data.order);
    if(paymentsResult.status==='fulfilled'){
      const rows=paymentsResult.value.data?.data?.payments||[];
      if(rows.length)setLastPayment(rows[0]);
    }
  };

  const pay=async e=>{
    e.preventDefault();
    if(paymentSubmitting.current||busy)return;
    if(order.paymentStatus!=='UNPAID'){
      const message='This order is already paid. Another payment cannot be recorded.';
      setPaymentError(message);toast(message,'error');return;
    }
    if(order.status==='CANCELLED')return;
    paymentSubmitting.current=true;
    setBusy(true);setPaymentError('');
    try{
      const r=await paymentsApi.create({order:id,amount:Number(order.total),method:payForm.method,status:'SUCCESS',...(payForm.transactionId.trim()&&{transactionId:payForm.transactionId.trim()})});
      setLastPayment(r.data?.data?.payment||null);
      await refreshPaymentState();
      toast('Payment recorded successfully');
      setPayment(false);
    }catch(e){
      const message=errorMessage(e);
      setPaymentError(message);
      // Keep the modal open and re-read authoritative state. This also handles a second client paying the order first.
      try{await refreshPaymentState()}catch(refreshError){logs.error('Payment state refresh after failure failed',{message:errorMessage(refreshError)})}
      toast(message,'error');
    }finally{paymentSubmitting.current=false;setBusy(false)}
  };

  if(loading)return <Loading/>;
  if(error)return <ErrorState message={error} onRetry={load}/>;

  const allowed=transitions[order.status]||[];
  const nextStatus=allowed.find(s=>s!=='CANCELLED');
  const canOperate=operationalRoles.has(user?.role);
  const canCancel=canOperate&&allowed.includes('CANCELLED');
  const canCollectPayment=canOperate&&order.paymentStatus==='UNPAID'&&order.status!=='CANCELLED';
  const showTax=Number(order.tax)!==0;
  const showDiscount=Number(order.discount)!==0;

  return <>
    <PageHeader eyebrow="Order detail" title={order.orderNo} description="Backend-authoritative order, pricing and workflow" actions={<Link className="btn" to="/orders"><ArrowLeft size={16}/>All Orders</Link>}/>
    <div className="order-detail-summary">
      <div className="order-meta-card"><UserRound size={18}/><div><span>Member / Customer</span><strong>{order.member?.name||'—'}</strong><small>{order.member?.email||order.member?.mobile||'No contact returned'}</small></div></div>
      <div className="order-meta-card"><Clock3 size={18}/><div><span>Created</span><strong>{dateTime(order.createdAt)}</strong><small>Order #{order.orderNo}</small></div></div>
      <div className="order-meta-card"><ReceiptText size={18}/><div><span>Order status</span><Badge>{order.status}</Badge><small>Payment: {order.paymentStatus}</small></div></div>
      <div className="order-meta-card"><CreditCard size={18}/><div><span>Final total</span><strong className="order-meta-total">{money(order.total)}</strong><Badge>{order.paymentStatus}</Badge>{order.paymentStatus==='PAID'&&<small>Payment recorded{lastPayment?.status?` · ${lastPayment.status}`:''}</small>}</div></div>
    </div>
    <section className="card order-status-flow" aria-label="Order status progress">
      <div className="card-head split"><div><span className="section-kicker">Order processing</span><h2>Status flow</h2><p>Current state is returned by the backend.</p></div><Badge>{order.status}</Badge></div>
      {order.status==='CANCELLED'?<div className="cancelled-flow"><XCircle size={18}/><div><strong>Order cancelled</strong><span>No further status transitions are permitted.</span></div></div>:<div className="status-stepper">{statusSteps.map((step,index)=>{const current=statusSteps.indexOf(order.status);const done=index<current;const active=index===current;return <div key={step} className={`status-step ${done?'done':''} ${active?'active':''}`}><span className="status-step-dot">{done?<CheckCircle2 size={14}/>:index+1}</span><strong>{step}</strong></div>})}</div>}
    </section>
    <div className="detail-grid">
      <section className="card order-detail-card">
        <div className="card-head split"><div><span className="section-kicker">Order lines</span><h2>Items</h2><p>{order.items?.length||0} line item{order.items?.length===1?'':'s'} · persisted prices</p></div><div className="badge-row"><Badge>{order.status}</Badge><Badge>{order.paymentStatus}</Badge></div></div>
        <div className="invoice-table order-lines-table">
          <div className="invoice-row invoice-head"><span>Item</span><span>Qty</span><span>Unit price</span><span>Line total</span></div>
          {order.items?.map(x=><div className="invoice-row" key={idOf(x)}><strong>{x.name||x.food?.name||'Food item'}</strong><span>{x.quantity}</span><span>{money(x.unitPrice)}</span><strong>{money(x.total)}</strong></div>)}
        </div>
        <div className="totals order-detail-totals">
          <div><span>Subtotal</span><strong>{money(order.subtotal)}</strong></div>
          {showTax&&<div><span>Tax</span><strong>{money(order.tax)}</strong></div>}
          {showDiscount&&<div><span>Discount</span><strong>- {money(order.discount)}</strong></div>}
          <div className="grand-total"><span>Final total</span><strong>{money(order.total)}</strong></div>
        </div>
        {order.notes&&<div className="order-notes"><span>Order notes</span><p>{order.notes}</p></div>}
      </section>
      <aside className="card action-panel order-workflow-panel">
        <div className="card-head"><span className="section-kicker">Workflow</span><h2>Available actions</h2><p>Only actions valid for the current backend state are shown.</p></div>
        {canOperate&&nextStatus&&<button className="btn btn-primary btn-lg" disabled={busy} onClick={()=>updateStatus(nextStatus)}><CheckCircle2 size={17}/>{progressLabel[nextStatus]||`Move to ${nextStatus}`}</button>}
        {canCancel&&<button className="btn btn-danger" disabled={busy} onClick={()=>setCancelOpen(true)}><XCircle size={17}/>Cancel Order</button>}
        {canCollectPayment&&<button className="btn" disabled={busy} onClick={()=>{setPaymentError('');setPayment(true)}}><CreditCard size={17}/>Collect Payment</button>}
        <Link className="btn" to={`/invoices/order/${id}`}><ReceiptText size={17}/>View Invoice</Link>
        {!nextStatus&&!canCancel&&<div className="terminal-state"><CheckCircle2 size={18}/><div><strong>{order.status==='COMPLETED'?'Order workflow complete':'No status actions available'}</strong><span>{order.status==='CANCELLED'?'This order is cancelled and cannot transition further.':'The backend exposes no further order transition from this state.'}</span></div></div>}
        <div className="workflow-note"><strong>Backend-controlled workflow</strong><p>Status transitions, cancellation reversal, totals and payment state are validated by the API. This screen does not invent transitions.</p></div>
      </aside>
    </div>
    {payment&&<Modal title="Collect manual payment" onClose={()=>!busy&&setPayment(false)} footer={<><button className="btn" disabled={busy} onClick={()=>setPayment(false)}>Cancel</button><button form="payment-form" className="btn btn-primary" disabled={busy}>{busy?'Recording…':`Record ${money(order.total)}`}</button></>}><form id="payment-form" className="form-grid" onSubmit={pay}><div className="payment-order-context full"><span>Order</span><strong>{order.orderNo}</strong><small>Manual Phase-1 payment record — no gateway is contacted.</small></div><div className="payment-amount full"><span>Backend-authoritative payable amount</span><strong>{money(order.total)}</strong></div>{paymentError&&<div className="form-error full" role="alert">{paymentError}</div>}<Field label="Payment method" full><select disabled={busy} value={payForm.method} onChange={e=>setPayForm({...payForm,method:e.target.value})}>{paymentMethods.map(x=><option key={x} value={x}>{x}</option>)}</select></Field><Field label={payForm.method==='CASH'?'Receipt / reference ID (optional)':'Transaction / reference ID (optional)'} full><input disabled={busy} maxLength={160} placeholder={payForm.method==='UPI'?'UPI transaction/reference':payForm.method==='CARD'?'Card terminal/reference':payForm.method==='WALLET'?'Wallet reference':payForm.method==='ONLINE'?'Online transaction/reference':'Optional cash receipt reference'} value={payForm.transactionId} onChange={e=>setPayForm({...payForm,transactionId:e.target.value})}/></Field></form></Modal>}
    {cancelOpen&&<Confirm danger title="Cancel this order?" message="The backend will reverse the applicable stock/recipe consumption and void its invoice. This transition cannot be undone." confirmLabel="Cancel Order" onCancel={()=>!busy&&setCancelOpen(false)} onConfirm={()=>updateStatus('CANCELLED')}/>} 
  </>;
}
