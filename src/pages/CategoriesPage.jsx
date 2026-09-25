import {useCallback,useEffect,useState} from 'react';
import {Pencil,Plus,Search,Trash2} from 'lucide-react';
import api from '../services/api';
import {errorMessage,idOf} from '../utils/format';
import {PageHeader,Badge,Modal,Field,ErrorState,Confirm} from '../components/UI';
import DataTable from '../components/DataTable';
import {useToast} from '../context/ToastContext';

const blank={name:'',description:'',status:'ACTIVE'};
const payloadOf=form=>({name:form.name.trim(),description:form.description.trim(),status:form.status});
const logs=console;

export default function CategoriesPage(){
  const [rows,setRows]=useState([]);const [loading,setLoading]=useState(true);const [q,setQ]=useState('');const [status,setStatus]=useState('');
  const [open,setOpen]=useState(false);const [editing,setEditing]=useState(null);const [form,setForm]=useState(blank);const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');const [formError,setFormError]=useState('');const [confirming,setConfirming]=useState(null);const toast=useToast();
  const load=useCallback(async()=>{setLoading(true);setError('');try{logs.info('Loading food categories',{q,status});const params={};if(q.trim())params.q=q.trim();if(status)params.status=status;const r=await api.get('/categories',{params});setRows(r.data.data.categories||[]);logs.info('Food categories loaded',{count:r.data.data.categories?.length||0})}catch(e){const message=errorMessage(e);logs.error('Food categories load failed',{message});setError(message)}finally{setLoading(false)}},[q,status]);
  useEffect(()=>{const t=setTimeout(load,250);return()=>clearTimeout(t)},[load]);
  const startAdd=()=>{setEditing(null);setForm(blank);setFormError('');setOpen(true)};
  const startEdit=row=>{setEditing(row);setForm({name:row.name||'',description:row.description||'',status:row.status||'ACTIVE'});setFormError('');setOpen(true)};
  const close=()=>{if(busy)return;setOpen(false);setEditing(null);setFormError('')};
  const submit=async e=>{e.preventDefault();if(busy)return;setFormError('');setBusy(true);try{logs.info('Saving food category',{editing:Boolean(editing)});const payload=payloadOf(form);const r=editing?await api.put(`/categories/${idOf(editing)}`,payload):await api.post('/categories',payload);logs.info('Food category saved',{editing:Boolean(editing)});toast(r.data?.message||`Category ${editing?'updated':'created'}`);close();await load()}catch(e){const message=errorMessage(e);logs.error('Food category save failed',{message});setFormError(message);toast(message,'error')}finally{setBusy(false)}};
  const remove=async()=>{if(!confirming)return;setBusy(true);try{logs.info('Deleting or deactivating food category',{categoryId:idOf(confirming)});const r=await api.delete(`/categories/${idOf(confirming)}`);logs.info('Food category delete/deactivate completed');toast(r.data?.message||'Category deleted or deactivated');setConfirming(null);await load()}catch(e){const message=errorMessage(e);logs.error('Food category delete/deactivate failed',{message});toast(message,'error');setConfirming(null)}finally{setBusy(false)}};
  const cols=[
    {key:'name',label:'Category',render:r=><strong>{r.name}</strong>},
    {key:'description',label:'Description',render:r=><span className="category-description">{r.description||'—'}</span>},
    {key:'foodCount',label:'Foods',render:r=>r.foodCount??'—'},
    {key:'status',label:'Status',render:r=><Badge>{r.status}</Badge>},
    {key:'actions',label:'Actions',render:r=><div className="row-actions"><button className="btn btn-compact" onClick={()=>startEdit(r)} aria-label={`Edit ${r.name}`}><Pencil size={14}/>Edit</button><button className="icon-btn category-delete" onClick={()=>setConfirming(r)} aria-label={`Delete or deactivate ${r.name}`} title="Delete / deactivate"><Trash2 size={15}/></button></div>}
  ];
  return <>
    <PageHeader title="Categories" description="Organize foods into clear menu groups." actions={<button className="btn btn-primary" onClick={startAdd}><Plus size={17}/>Add Category</button>}/>
    <div className="card table-card"><div className="table-toolbar categories-toolbar"><div className="search-box"><Search size={17}/><input aria-label="Search categories" placeholder="Search categories" value={q} onChange={e=>setQ(e.target.value)}/></div><div className="filter-control"><select aria-label="Filter by status" value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option></select></div></div>{error?<ErrorState message={error} onRetry={load}/>:<DataTable columns={cols} rows={rows} loading={loading} emptyTitle="No categories found"/>}</div>
    {open&&<Modal title={editing?'Edit category':'Add category'} onClose={close} footer={<><button className="btn" onClick={close} disabled={busy}>Cancel</button><button form="category-form" className="btn btn-primary" disabled={busy}>{busy?'Saving…':editing?'Save changes':'Save category'}</button></>}><form id="category-form" className="form-grid" onSubmit={submit}>{formError&&<div className="form-error full" role="alert">{formError}</div>}<Field label="Category name" full><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} minLength={2} maxLength={80} required autoFocus/></Field><Field label="Description" full><textarea rows="3" maxLength={300} value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></Field><Field label="Status"><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option></select></Field></form></Modal>}
    {confirming&&<Confirm title="Delete category?" message={`Delete “${confirming.name}”? If it is already referenced by foods or other records, the backend will safely deactivate it instead of removing it.`} onCancel={()=>!busy&&setConfirming(null)} onConfirm={remove} confirmLabel={busy?'Working…':'Delete / deactivate'} danger/>}
  </>;
}
