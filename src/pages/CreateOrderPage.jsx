import {useEffect,useMemo,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Minus,Plus,Search,ShoppingBag,Trash2,UserRound} from 'lucide-react';
import {foodsApi,membersApi,ordersApi} from '../services/domainApi';
import {money,errorMessage,idOf} from '../utils/format';
import {PageHeader,Loading,ErrorState} from '../components/UI';
import {useToast} from '../context/ToastContext';
import FoodImage from '../components/FoodImage';

export default function CreateOrderPage(){
  const [foods,setFoods]=useState([]),[members,setMembers]=useState([]),[items,setItems]=useState([]);
  const [member,setMember]=useState(''),[notes,setNotes]=useState(''),[query,setQuery]=useState(''),[category,setCategory]=useState('ALL');
  const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(''),[submitError,setSubmitError]=useState('');
  const nav=useNavigate(),toast=useToast();
  useEffect(()=>{Promise.all([foodsApi.list({status:'ACTIVE'}),membersApi.list({role:'MEMBER',status:'ACTIVE'})]).then(([f,m])=>{setFoods(f.data.data.foods||[]);setMembers(m.data.data.members||[])}).catch(e=>setError(errorMessage(e))).finally(()=>setLoading(false))},[]);
  const categories=useMemo(()=>[...new Map(foods.filter(f=>f.category).map(f=>[idOf(f.category),f.category])).values()],[foods]);
  const visibleFoods=useMemo(()=>{const q=query.trim().toLowerCase();return foods.filter(f=>(category==='ALL'||idOf(f.category)===category)&&(!q||f.name?.toLowerCase().includes(q)||f.category?.name?.toLowerCase().includes(q)))},[foods,query,category]);
  const selectedMember=members.find(m=>idOf(m)===member);
  const add=f=>setItems(v=>v.some(x=>idOf(x.food)===idOf(f))?v.map(x=>idOf(x.food)===idOf(f)?{...x,quantity:x.quantity+1}:x):[...v,{food:f,quantity:1}]);
  const qty=(id,n)=>setItems(v=>v.map(x=>idOf(x.food)===id?{...x,quantity:Math.max(1,n)}:x));
  const itemCount=items.reduce((s,x)=>s+x.quantity,0);
  const subtotal=useMemo(()=>items.reduce((s,x)=>s+Number(x.food.price||0)*x.quantity,0),[items]);
  const submit=async()=>{
    if(busy)return;
    if(!member||!items.length){const msg='Select a member and add at least one food before creating the order.';setSubmitError(msg);return toast(msg,'error')}
    setSubmitError('');setBusy(true);
    try{
      const payload={member,items:items.map(x=>({food:idOf(x.food),quantity:x.quantity}))};
      if(notes.trim())payload.notes=notes.trim();
      const r=await ordersApi.create(payload);
      toast('Order created');
      nav(`/orders/${idOf(r.data.data.order)}`);
    }catch(e){
      const msg=errorMessage(e);
      setSubmitError(msg);
      toast(msg,'error');
    }finally{setBusy(false)}
  };
  if(loading)return <Loading/>;if(error)return <ErrorState message={error}/>;
  return <><PageHeader title="Create Order" description="Build a canteen order. Displayed prices are previews; the backend validates stock and calculates the final total."/>
    <div className="pos-layout">
      <section className="pos-menu card">
        <div className="pos-customer-row"><div><span className="section-kicker">Customer</span><h2>Select member</h2></div><label className="member-select-wrap"><UserRound size={17}/><select value={member} disabled={busy} onChange={e=>{setMember(e.target.value);setSubmitError('')}}><option value="">Choose active member</option>{members.map(m=><option key={idOf(m)} value={idOf(m)}>{m.name} · {m.email}</option>)}</select></label></div>
        <div className="pos-menu-head"><div><span className="section-kicker">Active menu</span><h2>Add food items</h2></div><div className="pos-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search food or category" aria-label="Search active foods"/></div></div>
        <div className="category-chips"><button type="button" aria-pressed={category==='ALL'} className={category==='ALL'?'active':''} onClick={()=>setCategory('ALL')}>All</button>{categories.map(c=><button type="button" key={idOf(c)} aria-pressed={category===idOf(c)} className={category===idOf(c)?'active':''} onClick={()=>setCategory(idOf(c))}>{c.name}</button>)}</div>
        {visibleFoods.length?<div className="pos-food-grid">{visibleFoods.map(f=>{const inCart=items.find(x=>idOf(x.food)===idOf(f));return <button className="pos-food-card" key={idOf(f)} disabled={busy} onClick={()=>add(f)}><div className="pos-food-image"><FoodImage src={f.image} alt={`${f.name} food`} /></div><div className="pos-food-copy"><span>{f.category?.name||'Uncategorized'}</span><strong>{f.name}</strong><b>{money(f.price)}</b></div><span className="pos-add"><Plus size={15}/>{inCart?inCart.quantity:'Add'}</span></button>})}</div>:<div className="pos-empty">No active foods match this search.</div>}
      </section>
      <aside className="card pos-cart">
        <div className="pos-cart-head"><div><span className="section-kicker">Current order</span><h2>Order Summary</h2></div><span className="cart-count">{itemCount} item{itemCount===1?'':'s'}</span></div>
        {selectedMember&&<div className="selected-customer"><UserRound size={16}/><div><strong>{selectedMember.name}</strong><span>{selectedMember.email}</span></div></div>}
        {!items.length?<div className="basket-empty"><ShoppingBag/><strong>Your order is empty</strong><span>Select foods from the menu to begin.</span></div>:<div className="pos-cart-lines">{items.map(x=><div className="pos-cart-line" key={idOf(x.food)}><div className="cart-line-main"><strong>{x.food.name}</strong><span>{money(x.food.price)} each</span></div><strong>{money(Number(x.food.price||0)*x.quantity)}</strong><div className="qty-control"><button aria-label={`Decrease ${x.food.name}`} disabled={busy} onClick={()=>qty(idOf(x.food),x.quantity-1)}><Minus size={14}/></button><span>{x.quantity}</span><button aria-label={`Increase ${x.food.name}`} disabled={busy} onClick={()=>qty(idOf(x.food),x.quantity+1)}><Plus size={14}/></button></div><button className="trash-btn" aria-label={`Remove ${x.food.name}`} disabled={busy} onClick={()=>setItems(v=>v.filter(y=>idOf(y.food)!==idOf(x.food)))}><Trash2 size={15}/></button></div>)}</div>}
        <label className="notes-field">Order notes<textarea rows="3" maxLength="500" value={notes} disabled={busy} onChange={e=>setNotes(e.target.value)} placeholder="Optional preparation/order note"/></label>
        <div className="pos-totals"><div><span>Preview subtotal</span><strong>{money(subtotal)}</strong></div><div className="preview-total"><span>Preview total</span><strong>{money(subtotal)}</strong></div></div>
        {submitError&&<div className="order-submit-error" role="alert"><strong>Order could not be created.</strong><span>{submitError}</span><small>Your selected member, items, quantities and notes have been kept. Review them and try again.</small></div>}
        <p className="helper">Preview only. Food prices, final totals and inventory availability are authoritative on the backend.</p>
        <button className="btn btn-primary btn-lg pos-submit" disabled={busy||!member||!items.length} onClick={submit}>{busy?'Creating order…':`Create Order · ${money(subtotal)}`}</button>
      </aside>
    </div></>;
}
