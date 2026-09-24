import {useCallback,useEffect,useState} from 'react';
import {Pencil,Plus,Search,Users} from 'lucide-react';
import api from '../services/api';
import {dateOnly,errorMessage,idOf} from '../utils/format';
import {isEmail} from '../utils/forms';
import {PageHeader,Badge,Modal,Field,ErrorState} from '../components/UI';
import DataTable from '../components/DataTable';
import {useToast} from '../context/ToastContext';
import {useAuth} from '../context/AuthContext';
import {isAdmin} from '../utils/access';
import MobileInput from '../components/MobileInput';

const blank={name:'',email:'',mobile:'',password:'',department:'',status:'ACTIVE'};
const statuses=['ACTIVE','INACTIVE','SUSPENDED'];
const logs=console;

export default function MembersPage(){
  const {user}=useAuth(); const canManage=isAdmin(user);
  const [rows,setRows]=useState([]);const [loading,setLoading]=useState(true);const [q,setQ]=useState('');const [status,setStatus]=useState('');
  const [open,setOpen]=useState(false);const [editing,setEditing]=useState(null);const [form,setForm]=useState(blank);const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [formError,setFormError]=useState('');
  const toast=useToast();
  const load=useCallback(async()=>{setLoading(true);try{const r=await api.get('/members',{params:{role:'MEMBER',...(q&&{q}),...(status&&{status})}});setRows(r.data.data.members||[]);setError('');logs.info('Members loaded')}catch(e){logs.error('Members load failed');setError(errorMessage(e))}finally{setLoading(false)}},[q,status]);
  useEffect(()=>{const t=setTimeout(load,250);return()=>clearTimeout(t)},[load]);
  const openCreate=()=>{setEditing(null);setForm(blank);setFormError('');setOpen(true)};
  const openEdit=(member)=>{setEditing(member);setForm({name:member.name||'',email:member.email||'',mobile:member.mobile||'',password:'',department:member.department||'',status:member.status||'ACTIVE'});setFormError('');setOpen(true)};
  const close=()=>{if(!busy){setOpen(false);setEditing(null);setFormError('')}};
  const submit=async e=>{e.preventDefault();if(busy)return;setFormError('');if(!editing&&!isEmail(form.email)){const message='Enter a valid email address.';setFormError(message);toast(message,'error');return}setBusy(true);try{
    if(editing){await api.put(`/members/${idOf(editing)}`,{name:form.name.trim(),mobile:form.mobile.trim(),department:form.department.trim(),status:form.status});logs.info('Member updated');toast('Member updated')}
    else{await api.post('/members',{name:form.name.trim(),email:form.email.trim(),password:form.password,mobile:form.mobile.trim(),department:form.department.trim(),role:'MEMBER',status:form.status});logs.info('Member created');toast('Member created')}
    setOpen(false);setEditing(null);setForm(blank);await load();
  }catch(e){logs.error('Member save failed');const message=errorMessage(e);setFormError(message);toast(message,'error')}finally{setBusy(false)}};
  const cols=[
    {key:'name',label:'Member',render:r=><div className="member-cell">{r.profileImage?<img className="member-avatar" src={r.profileImage} alt=""/>:<span className="member-avatar member-avatar-fallback"><Users size={16}/></span>}<div><strong>{r.name}</strong><div className="subtext">{r.email}</div></div></div>},
    {key:'mobile',label:'Mobile',render:r=>r.mobile||'—'},
    {key:'department',label:'Department',render:r=>r.department||'—'},
    {key:'status',label:'Status',render:r=><Badge>{r.status}</Badge>},
    {key:'createdAt',label:'Joined',render:r=>dateOnly(r.createdAt)},
    {key:'actions',label:'',render:r=>canManage?<button className="icon-btn table-action" aria-label={`Edit ${r.name}`} title="Edit member" onClick={()=>openEdit(r)}><Pencil size={16}/></button>:<span className="muted-note">Read only</span>}
  ];
  return <><PageHeader title="Members" description="Manage canteen members using the backend user/member records." actions={canManage?<button className="btn btn-primary" onClick={openCreate}><Plus size={17}/>Add Member</button>:null}/><div className="card table-card"><div className="table-toolbar members-toolbar"><div className="search-box"><Search size={17}/><input placeholder="Search name, email or mobile" value={q} onChange={e=>setQ(e.target.value)}/></div><select aria-label="Filter members by status" value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option>{statuses.map(x=><option key={x} value={x}>{x}</option>)}</select></div>{error?<ErrorState message={error} onRetry={load}/>:<DataTable columns={cols} rows={rows} loading={loading} emptyTitle="No members found"/>}</div>{open&&<Modal title={editing?'Edit member':'Add member'} onClose={close} footer={<><button className="btn" onClick={close} disabled={busy}>Cancel</button><button form="member-form" className="btn btn-primary" disabled={busy}>{busy?'Saving…':editing?'Save changes':'Create member'}</button></>}><form id="member-form" className="form-grid" onSubmit={submit}>{formError&&<div className="form-error form-full" role="alert">{formError}</div>}<Field label="Full name"><input required minLength={2} maxLength={80} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></Field><Field label="Mobile"><MobileInput name="mobile" value={form.mobile} onChange={value=>setForm({...form,mobile:value})}/></Field><Field label="Email" full><input required={!editing} disabled={Boolean(editing)} type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>{editing&&<span className="field-hint">Email is not editable by the Phase-1 member update API.</span>}</Field>{!editing&&<Field label="Temporary password" full><input required type="password" minLength={8} maxLength={128} autoComplete="new-password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></Field>}<Field label="Department"><input maxLength={80} value={form.department} onChange={e=>setForm({...form,department:e.target.value})}/></Field><Field label="Status"><select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{statuses.map(x=><option key={x}>{x}</option>)}</select></Field></form></Modal>}</>;
}
