import {useCallback,useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {Pencil,Plus,Search,Utensils} from 'lucide-react';
import api from '../services/api';
import {money,errorMessage,idOf} from '../utils/format';
import {nonNegativeNumber} from '../utils/forms';
import {PageHeader,Badge,Modal,Field,ErrorState} from '../components/UI';
import DataTable from '../components/DataTable';
import FoodImage from '../components/FoodImage';
import {useToast} from '../context/ToastContext';

const blank={name:'',description:'',price:'',category:'',status:'ACTIVE',image:''};
const toForm=(food)=>({name:food.name||'',description:food.description||'',price:food.price??'',category:idOf(food.category)||food.category||'',status:food.status||'ACTIVE',image:food.image||''});
const logs=console;

export default function FoodsPage(){
  const [rows,setRows]=useState([]),[cats,setCats]=useState([]),[loading,setLoading]=useState(true);
  const [q,setQ]=useState(''),[category,setCategory]=useState(''),[status,setStatus]=useState('');
  const [open,setOpen]=useState(false),[editing,setEditing]=useState(null),[form,setForm]=useState(blank),[busy,setBusy]=useState(false),[error,setError]=useState(''),[formError,setFormError]=useState('');
  const toast=useToast();

  const load=useCallback(async()=>{setLoading(true);try{logs.info('Loading food items',{q,category,status});const [f,c]=await Promise.all([api.get('/foods',{params:{...(q&&{q}),...(category&&{category}),...(status&&{status})}}),api.get('/categories',{params:{status:'ACTIVE'}})]);setRows(f.data.data.foods||[]);setCats(c.data.data.categories||[]);setError('');logs.info('Food items loaded',{count:f.data.data.foods?.length||0})}catch(e){const message=errorMessage(e);logs.error('Food items load failed',{message});setError(message)}finally{setLoading(false)}},[q,category,status]);
  useEffect(()=>{const t=setTimeout(load,250);return()=>clearTimeout(t)},[load]);

  const beginAdd=()=>{setEditing(null);setForm(blank);setFormError('');setOpen(true)};
  const beginEdit=(food)=>{setEditing(food);setForm(toForm(food));setFormError('');setOpen(true)};
  const close=()=>{if(!busy){setOpen(false);setEditing(null);setForm(blank);setFormError('')}};
  const submit=async e=>{e.preventDefault();if(busy)return;setFormError('');const price=nonNegativeNumber(form.price);if(price===null){const message='Enter a valid price of 0 or more.';setFormError(message);toast(message,'error');return}if(!form.category){const message='Select an active category.';setFormError(message);toast(message,'error');return}setBusy(true);try{logs.info('Saving food item',{editing:Boolean(editing)});const payload={name:form.name.trim(),description:form.description.trim(),price,category:form.category,status:form.status,image:form.image.trim()};if(editing){await api.put(`/foods/${idOf(editing)}`,payload);toast('Food updated')}else{await api.post('/foods',payload);toast('Food added')}logs.info('Food item saved',{editing:Boolean(editing)});close();await load()}catch(e){const message=errorMessage(e);logs.error('Food item save failed',{message});setFormError(message);toast(message,'error')}finally{setBusy(false)}};

  const cols=[
    {key:'name',label:'Food Name',render:r=><div className="food-cell"><div className="food-thumb"><FoodImage src={r.image} alt={`${r.name} food`} /></div><div><strong>{r.name}</strong>{r.description&&<div className="subtext food-description">{r.description}</div>}</div></div>},
    {key:'category',label:'Category',render:r=>r.category?.name||'—'},
    {key:'price',label:'Price',render:r=><strong>{money(r.price)}</strong>},
    {key:'status',label:'Status',render:r=><Badge>{r.status}</Badge>},
    {key:'actions',label:'Actions',render:r=><button className="btn btn-compact" onClick={()=>beginEdit(r)} aria-label={`Edit ${r.name}`}><Pencil size={14}/>Edit</button>}
  ];

  return <>
    <PageHeader title="Foods / Menu" description="Manage menu items, categories and authoritative selling prices." actions={<><Link className="btn" to="/categories">Manage Categories</Link><button className="btn btn-primary" onClick={beginAdd}><Plus size={17}/>Add Food</button></>}/>
    <div className="card table-card">
      <div className="table-toolbar foods-toolbar">
        <div className="search-box"><Search size={17}/><input placeholder="Search foods" value={q} onChange={e=>setQ(e.target.value)} aria-label="Search foods"/></div>
        <div className="filter-group">
          <div className="filter-control"><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter by category"><option value="">All categories</option>{cats.map(c=><option key={idOf(c)} value={idOf(c)}>{c.name}</option>)}</select></div>
          <div className="filter-control"><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Filter by status"><option value="">All statuses</option><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option></select></div>
        </div>
      </div>
      {error?<ErrorState message={error} onRetry={load}/>:<DataTable columns={cols} rows={rows} loading={loading} emptyTitle="No foods found"/>}
    </div>
    {open&&<Modal title={editing?'Edit food':'Add food'} onClose={close} footer={<><button className="btn" onClick={close} disabled={busy}>Cancel</button><button form="food-form" className="btn btn-primary" disabled={busy}>{busy?'Saving…':editing?'Save changes':'Add food'}</button></>}>
      <form id="food-form" className="form-grid" onSubmit={submit}>{formError&&<div className="form-error full" role="alert">{formError}</div>}
        <Field label="Food name"><input required minLength={2} maxLength={120} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></Field>
        <Field label="Price (₹)"><input required type="number" min="0" max="100000" step="0.01" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></Field>
        <Field label="Category"><select required value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option value="">Select category</option>{cats.map(c=><option key={idOf(c)} value={idOf(c)}>{c.name}</option>)}</select></Field>
        <Field label="Status"><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option></select></Field>
        <Field label="Image URL" full><input type="url" maxLength={500} placeholder="https://…" value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/></Field>
        <Field label="Description" full><textarea rows="3" maxLength={500} value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></Field>
      </form>
    </Modal>}
  </>
}
