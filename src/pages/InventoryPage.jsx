import {useCallback,useEffect,useMemo,useState} from 'react';
import {AlertTriangle,History,PackageCheck,RefreshCw,SlidersHorizontal} from 'lucide-react';
import api from '../services/api';
import {money,dateTime,errorMessage,idOf} from '../utils/format';
import {PageHeader,Badge,Modal,Field,ErrorState} from '../components/UI';
import DataTable from '../components/DataTable';
import {useToast} from '../context/ToastContext';
import {useAuth} from '../context/AuthContext';
import {isAdmin} from '../utils/access';

const n=value=>Number(value||0);

export default function InventoryPage(){
  const {user}=useAuth(); const canAdjust=isAdmin(user);
  const [rows,setRows]=useState([]);
  const [foods,setFoods]=useState([]);
  const [summary,setSummary]=useState({});
  const [ledger,setLedger]=useState([]);
  const [loading,setLoading]=useState(true);
  const [refreshing,setRefreshing]=useState(false);
  const [open,setOpen]=useState(false);
  const [form,setForm]=useState({food:'',quantity:'',note:''});
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [formError,setFormError]=useState('');
  const toast=useToast();

  const load=useCallback(async({silent=false}={})=>{
    silent?setRefreshing(true):setLoading(true);
    try{
      const [inventoryRes,ledgerRes,foodsRes]=await Promise.all([
        api.get('/inventory'),
        api.get('/inventory/ledger',{params:{limit:30}}),
        api.get('/foods',{params:{status:'ACTIVE'}})
      ]);
      setRows(inventoryRes.data.data.inventory||[]);
      setSummary(inventoryRes.data.data.summary||{});
      setLedger(ledgerRes.data.data.entries||[]);
      setFoods(foodsRes.data.data.foods||[]);
      setError('');
      return true;
    }catch(e){
      setError(errorMessage(e));
      return false;
    }finally{
      setLoading(false);
      setRefreshing(false);
    }
  },[]);

  useEffect(()=>{load()},[load]);

  const inventoryByFood=useMemo(()=>new Map(rows.map(row=>[String(idOf(row.food)),row])),[rows]);
  const selectedRow=inventoryByFood.get(String(form.food));
  const selectedFood=foods.find(food=>String(idOf(food))===String(form.food));
  const projected=selectedRow?n(selectedRow.quantity)+n(form.quantity):n(form.quantity);

  const openAdjust=()=>{setForm({food:'',quantity:'',note:''});setFormError('');setOpen(true)};
  const closeAdjust=()=>{if(!busy){setOpen(false);setFormError('')}};

  const submit=async e=>{
    e.preventDefault();
    setFormError('');
    const quantity=Number(form.quantity);
    if(!form.food){setFormError('Select a food item to adjust.');return}
    if(!Number.isFinite(quantity)||quantity===0){setFormError('Quantity change must be a non-zero number.');return}
    // This is only immediate UX feedback. The backend remains authoritative and re-validates stock transactionally.
    if(selectedRow&&projected<0){setFormError(`This would reduce stock below zero. Current stock is ${n(selectedRow.quantity)} ${selectedRow.unit||'units'}.`);return}
    setBusy(true);
    try{
      await api.post('/inventory/adjust',{food:form.food,quantity,note:form.note.trim()});
      const refreshed=await load({silent:true});
      if(!refreshed){
        setFormError('Stock was adjusted, but the latest inventory could not be reloaded. Use Refresh before making another adjustment.');
        return;
      }
      toast('Stock adjusted successfully');
      setOpen(false);
      setForm({food:'',quantity:'',note:''});
    }catch(e){
      // Never mutate local stock optimistically. A rejected backend transaction leaves the visible stock unchanged.
      setFormError(errorMessage(e));
    }finally{setBusy(false)}
  };

  const cols=[
    {key:'food',label:'Food',render:r=><div className="inventory-food"><div className="inventory-food-icon"><PackageCheck size={16}/></div><div><strong>{r.food?.name||'—'}</strong><span>{r.food?.status||'—'}</span></div></div>},
    {key:'quantity',label:'Current quantity',render:r=><strong>{n(r.quantity).toLocaleString('en-IN',{maximumFractionDigits:3})}</strong>},
    {key:'unit',label:'Unit',render:r=>r.unit||'—'},
    {key:'reorderLevel',label:'Reorder level',render:r=>n(r.reorderLevel).toLocaleString('en-IN',{maximumFractionDigits:3})},
    {key:'stock',label:'Stock status',render:r=><Badge>{n(r.quantity)<=n(r.reorderLevel)?'LOW STOCK':'IN STOCK'}</Badge>},
    {key:'value',label:'Approx. value',render:r=>money(n(r.quantity)*n(r.food?.price))}
  ];
  const lcols=[
    {key:'createdAt',label:'Date',render:r=>dateTime(r.createdAt)},
    {key:'food',label:'Food',render:r=>r.food?.name||'—'},
    {key:'type',label:'Type',render:r=><Badge>{r.type}</Badge>},
    {key:'quantity',label:'Change',render:r=><strong className={n(r.quantity)<0?'negative':'positive'}>{n(r.quantity)>0?'+':''}{n(r.quantity).toLocaleString('en-IN',{maximumFractionDigits:3})}</strong>},
    {key:'balanceAfter',label:'Balance',render:r=>n(r.balanceAfter).toLocaleString('en-IN',{maximumFractionDigits:3})},
    {key:'note',label:'Note',render:r=>r.note||'—'}
  ];

  return <>
    <PageHeader title="Inventory" description="Monitor current food stock, reorder thresholds and transaction-backed stock movements." actions={<div className="button-cluster"><button className="btn" disabled={loading||refreshing} onClick={()=>load({silent:true})}><RefreshCw size={16} className={refreshing?'spin-icon':''}/>{refreshing?'Refreshing…':'Refresh'}</button>{canAdjust&&<button className="btn btn-primary" onClick={openAdjust}><SlidersHorizontal size={17}/>Adjust Stock</button>}</div>}/>
    {error?<ErrorState message={error} onRetry={()=>load()}/>:<>
      <div className="metrics-grid metrics-four compact-metrics">
        <div className="card metric-card"><span className="metric-head">Inventory items</span><strong className="metric-value">{n(summary.items).toLocaleString('en-IN')}</strong><span className="metric-meta">Tracked food items</span></div>
        <div className="card metric-card"><span className="metric-head">Low stock</span><strong className="metric-value">{n(summary.lowStock).toLocaleString('en-IN')}</strong><span className="metric-meta">At or below reorder level</span></div>
        <div className="card metric-card"><span className="metric-head">Total units</span><strong className="metric-value">{n(summary.totalUnits).toLocaleString('en-IN',{maximumFractionDigits:2})}</strong><span className="metric-meta">Across current inventory</span></div>
        <div className="card metric-card"><span className="metric-head">Stock value</span><strong className="metric-value">{money(summary.stockValue)}</strong><span className="metric-meta">Approximate food value</span></div>
      </div>
      <div className="card table-card">
        <div className="card-head split"><div><h2>Current stock</h2><p>Live inventory returned by the backend. Low stock means quantity is at or below its reorder level.</p></div></div>
        <DataTable columns={cols} rows={rows} loading={loading} emptyTitle="No inventory yet"/>
      </div>
      <div className="card table-card section-space">
        <div className="card-head"><History size={18}/><div><h2>Recent stock ledger</h2><p>Latest persisted stock movements.</p></div></div>
        <DataTable columns={lcols} rows={ledger} loading={loading} emptyTitle="No stock movements yet"/>
      </div>
    </>}
    {open&&<Modal title="Adjust food stock" onClose={closeAdjust} footer={<><button className="btn" disabled={busy} onClick={closeAdjust}>Cancel</button><button form="adjust-form" className="btn btn-primary" disabled={busy}>{busy?'Updating stock…':'Update stock'}</button></>}>
      <form id="adjust-form" className="form-grid" onSubmit={submit}>
        {formError&&<div className="form-error form-full"><AlertTriangle size={16}/><span>{formError}</span></div>}
        <Field label="Food" full><select required disabled={busy} value={form.food} onChange={e=>{setForm({...form,food:e.target.value});setFormError('')}}><option value="">Select food</option>{foods.map(food=>{const row=inventoryByFood.get(String(idOf(food)));return <option key={idOf(food)} value={idOf(food)}>{food.name}{row?` · ${n(row.quantity)} ${row.unit||''} available`:' · no stock yet'}</option>})}</select></Field>
        <Field label="Quantity change" full><input type="number" step="0.001" required disabled={busy} value={form.quantity} onChange={e=>{setForm({...form,quantity:e.target.value});setFormError('')}} placeholder="Example: 10 to add, -5 to reduce"/><small className="field-hint">Use a positive value to add stock or a negative value to reduce it. Zero is not accepted.</small></Field>
        {form.food&&form.quantity&&<div className={`inventory-projection form-full ${projected<0?'projection-danger':''}`}><span>Current</span><strong>{selectedRow?`${n(selectedRow.quantity)} ${selectedRow.unit||''}`:'No inventory row'}</strong><span>After adjustment</span><strong>{projected.toLocaleString('en-IN',{maximumFractionDigits:3})} {selectedRow?.unit||''}</strong></div>}
        <Field label="Reason / note" full><textarea rows="3" maxLength="300" disabled={busy} value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="Optional reason for this adjustment"/></Field>
        <p className="inventory-authority-note form-full">The displayed projection is informational. The backend validates and commits the adjustment transactionally and will reject any update that would make stock negative.</p>
      </form>
    </Modal>}
  </>;
}
