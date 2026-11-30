import {useCallback,useEffect,useMemo,useState} from 'react';
import {HandCoins,RefreshCw} from 'lucide-react';
import {vendorPaymentsApi} from '../services/domainApi';
import {ErrorState,Loading,Modal} from '../components/UI';
import {useToast} from '../context/ToastContext';
import {errorMessage,formatDate} from '../utils/format';
import {useSubmissionLock} from '../utils/submission';

const logs=console;
const currency=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
const today=()=>new Date().toISOString().slice(0,10);
const paisa=value=>currency.format(Number(value||0)/100);
const rupeesInput=value=>value?`${Math.floor(value/100)}.${String(value%100).padStart(2,'0')}`:'';
const toPaisa=value=>{
 const text=String(value||'').trim();
 if(!/^\d+(\.\d{0,2})?$/.test(text))return null;
 const [whole,fraction='']=text.split('.');
 const amount=Number(whole)*100+Number(fraction.padEnd(2,'0'));
 return Number.isSafeInteger(amount)?amount:null;
};

export default function VendorPaymentsPage(){
 const toast=useToast(),runOnce=useSubmissionLock();
 const [summary,setSummary]=useState({supplierCount:0,totalOutstandingPaisa:0,overduePaisa:0});
 const [suppliers,setSuppliers]=useState([]),[payments,setPayments]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
 const [open,setOpen]=useState(false),[supplierId,setSupplierId]=useState(''),[supplier,setSupplier]=useState(null),[purchases,setPurchases]=useState([]),[purchaseLoading,setPurchaseLoading]=useState(false);
 const [allocations,setAllocations]=useState({}),[paymentDate,setPaymentDate]=useState(today()),[mode,setMode]=useState('BANK_TRANSFER'),[reference,setReference]=useState(''),[notes,setNotes]=useState(''),[saving,setSaving]=useState(false),[formError,setFormError]=useState('');
 const load=useCallback(async()=>{
  setLoading(true);setError('');
  try{
   const [outstandingResponse,paymentsResponse]=await Promise.all([vendorPaymentsApi.outstanding(),vendorPaymentsApi.list()]);
   const outstandingData=outstandingResponse.data?.data||{};
   setSummary(outstandingData.summary||{});setSuppliers(outstandingData.suppliers||[]);setPayments(paymentsResponse.data?.data?.payments||[]);
   logs.info('Vendor payments loaded',{suppliers:outstandingData.suppliers?.length||0});
  }catch(requestError){const message=errorMessage(requestError);logs.error('Vendor payments loading failed',{message});setError(message)}finally{setLoading(false)}
 },[]);
 useEffect(()=>{load()},[load]);
 const loadPurchases=useCallback(async id=>{
  if(!id){setSupplier(null);setPurchases([]);setAllocations({});return}
  setPurchaseLoading(true);setFormError('');
  try{
   const response=await vendorPaymentsApi.supplierPurchases(id),data=response.data?.data||{};
   setSupplier(data.supplier||null);setPurchases(data.purchases||[]);setAllocations({});
   logs.info('Supplier purchases loaded',{supplierId:id,purchases:data.purchases?.length||0});
  }catch(requestError){const message=errorMessage(requestError);logs.error('Supplier purchases loading failed',{supplierId:id,message});setFormError(message);setSupplier(null);setPurchases([])}finally{setPurchaseLoading(false)}
 },[]);
 const chooseSupplier=id=>{setSupplierId(id);loadPurchases(id)};
 const startPayment=(id='')=>{
  logs.info('Vendor payment form opened',{supplierId:id||null});
  setOpen(true);setSupplierId(id);setSupplier(null);setPurchases([]);setAllocations({});setPaymentDate(today());setMode('BANK_TRANSFER');setReference('');setNotes('');setFormError('');
  if(id)loadPurchases(id);
 };
 const amountPaisa=useMemo(()=>Object.values(allocations).reduce((total,value)=>total+(toPaisa(value)||0),0),[allocations]);
 const allocate=(purchase,value)=>{
  const converted=toPaisa(value);
  if(converted!==null&&converted>purchase.outstandingPaisa)return;
  setAllocations(current=>({...current,[purchase.id]:value}));setFormError('');
 };
 const submit=async event=>{
  event.preventDefault();
  await runOnce(async()=>{
   const selected=purchases.map(purchase=>({purchaseId:purchase.id,amountPaisa:toPaisa(allocations[purchase.id])||0})).filter(row=>row.amountPaisa>0);
   if(!supplierId){setFormError('Select a supplier.');return}
   if(!selected.length||amountPaisa<=0){setFormError('Enter a payment amount against at least one purchase.');return}
   setSaving(true);setFormError('');
   try{
    const response=await vendorPaymentsApi.create({supplierId,paymentDate,mode,amountPaisa,reference:reference.trim(),notes:notes.trim(),allocations:selected});
    const number=response.data?.data?.payment?.vendorPaymentNo||'Vendor payment';
    logs.info('Vendor payment created',{vendorPaymentNo:number});toast(`${number} recorded`);setOpen(false);await load();
   }catch(requestError){const message=errorMessage(requestError);logs.error('Vendor payment creation failed',{message});setFormError(message)}finally{setSaving(false)}
  });
 };
 if(loading)return <Loading label="Loading vendor payments…"/>;
 if(error)return <ErrorState message={error} onRetry={load}/>;
 return <div className="vendor-payments-page">
  <div className="vendor-payments-head"><h1>Vendor Payments</h1><div className="button-cluster"><button className="btn" type="button" onClick={load}><RefreshCw size={16}/>Refresh</button><button className="btn btn-primary" type="button" onClick={()=>startPayment()} disabled={!suppliers.length}><HandCoins size={16}/>Record Payment</button></div></div>
  <section className="vendor-payment-metrics" aria-label="Vendor payment summary">
   <div><span>Outstanding</span><strong>{paisa(summary.totalOutstandingPaisa)}</strong></div>
   <div><span>Suppliers</span><strong>{summary.supplierCount||0}</strong></div>
   <div><span>Overdue</span><strong>{paisa(summary.overduePaisa)}</strong></div>
  </section>
  <section className="panel vendor-payment-panel">
   <div className="panel-head"><h2>Supplier Outstanding</h2></div>
   {suppliers.length?<div className="table-shell"><table><thead><tr><th>Supplier</th><th>Open Purchases</th><th>Outstanding</th><th>Overdue</th><th>Oldest Due</th><th></th></tr></thead><tbody>{suppliers.map(row=><tr key={row.supplierId}><td><strong>{row.company||row.name}</strong>{row.company&&row.name&&<small>{row.name}</small>}</td><td>{row.purchaseCount}</td><td><strong>{paisa(row.outstandingPaisa)}</strong></td><td>{paisa(row.overduePaisa)}</td><td>{row.oldestDueDate?formatDate(row.oldestDueDate):'—'}</td><td><button className="btn btn-sm" type="button" onClick={()=>startPayment(row.supplierId)}>Pay</button></td></tr>)}</tbody></table></div>:<div className="vendor-payment-empty">No supplier outstanding.</div>}
  </section>
  <section className="panel vendor-payment-panel">
   <div className="panel-head"><h2>Recent Payments</h2></div>
   {payments.length?<div className="table-shell"><table><thead><tr><th>Payment</th><th>Date</th><th>Supplier</th><th>Mode</th><th>Reference</th><th>Amount</th></tr></thead><tbody>{payments.map(row=><tr key={row.id}><td><strong>{row.vendorPaymentNo}</strong></td><td>{formatDate(row.paymentDate)}</td><td>{row.supplier}</td><td>{row.mode.replaceAll('_',' ')}</td><td>{row.reference||'—'}</td><td><strong>{paisa(row.amountPaisa)}</strong></td></tr>)}</tbody></table></div>:<div className="vendor-payment-empty">No payments recorded.</div>}
  </section>
  {open&&<Modal wide title="Record Vendor Payment" onClose={()=>!saving&&setOpen(false)} footer={<><strong className="vendor-payment-total">Total {paisa(amountPaisa)}</strong><button className="btn" type="button" onClick={()=>setOpen(false)} disabled={saving}>Cancel</button><button className="btn btn-primary" form="vendor-payment-form" disabled={saving||purchaseLoading}>{saving?'Saving…':'Record Payment'}</button></>}>
   <form id="vendor-payment-form" className="vendor-payment-form" onSubmit={submit}>
    {formError&&<div className="form-error" role="alert">{formError}</div>}
    <div className="vendor-payment-fields">
     <label><span>Supplier</span><select required value={supplierId} onChange={event=>chooseSupplier(event.target.value)} disabled={saving}><option value="">Select supplier</option>{suppliers.map(row=><option key={row.supplierId} value={row.supplierId}>{row.company||row.name} · {paisa(row.outstandingPaisa)}</option>)}</select></label>
     <label><span>Payment Date</span><input required type="date" value={paymentDate} onChange={event=>setPaymentDate(event.target.value)} disabled={saving}/></label>
     <label><span>Mode</span><select value={mode} onChange={event=>setMode(event.target.value)} disabled={saving}><option value="BANK_TRANSFER">Bank Transfer</option><option value="UPI">UPI</option><option value="CASH">Cash</option><option value="CARD">Card</option><option value="OTHER">Other</option></select></label>
     <label><span>Reference</span><input maxLength="120" value={reference} onChange={event=>setReference(event.target.value)} disabled={saving}/></label>
    </div>
    <div className="vendor-payment-purchases">
     <div className="vendor-payment-subhead"><h3>Purchase Allocation</h3>{supplier&&<strong>{supplier.company||supplier.name}</strong>}</div>
     {purchaseLoading?<Loading label="Loading purchases…"/>:purchases.length?<div className="table-shell"><table><thead><tr><th>Purchase</th><th>Invoice</th><th>Purchase Date</th><th>Due Date</th><th>Outstanding</th><th>Pay ₹</th></tr></thead><tbody>{purchases.map(row=><tr key={row.id}><td><strong>{row.purchaseNo}</strong></td><td>{row.invoiceNo||'—'}</td><td>{formatDate(row.purchaseDate)}</td><td>{row.dueDate?formatDate(row.dueDate):'—'}</td><td>{paisa(row.outstandingPaisa)}</td><td><div className="vendor-allocation-input"><input aria-label={`Payment for ${row.purchaseNo}`} inputMode="decimal" placeholder="0.00" value={allocations[row.id]||''} onChange={event=>allocate(row,event.target.value)} disabled={saving}/><button type="button" onClick={()=>allocate(row,rupeesInput(row.outstandingPaisa))} disabled={saving}>Full</button></div></td></tr>)}</tbody></table></div>:supplierId?<div className="vendor-payment-empty">No open purchases.</div>:null}
    </div>
    <label className="vendor-payment-notes"><span>Notes</span><input maxLength="500" value={notes} onChange={event=>setNotes(event.target.value)} disabled={saving}/></label>
   </form>
  </Modal>}
 </div>;
}
