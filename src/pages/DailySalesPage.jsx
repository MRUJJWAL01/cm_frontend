import RowActions from '../components/RowActions';
import {useEffect,useMemo,useState} from 'react';
import {RefreshCw,Search,Plus,Trash2} from 'lucide-react';
import {dailySalesApi,foodsApi} from '../services/domainApi';
import {PageHeader,ErrorState,Loading,Modal} from '../components/UI';
import DataTable from '../components/DataTable';
import {money,errorMessage} from '../utils/format';
import {useSubmissionLock} from '../utils/submission';
import {useToast} from '../context/ToastContext';

const logs=console;
const CATEGORIES=['Breakfast','Lunch','Snacks','Dinner','Extra Food','Other'];
const FOOD_ITEM_CATEGORY='Other';
const MODES=[['CASH','Cash'],['UPI','UPI'],['BTC','BTC'],['STC','STC (Monthly Payment)'],['OTHER','Other']];
const today=()=>new Date().toISOString().slice(0,10);
let rowSequence=0;
const blankRow=category=>({key:`sales-row-${++rowSequence}`,foodId:'',itemName:'',category,rate:'',quantity:'',paymentMode:'CASH'});
const blank=()=>({saleDate:today(),notes:'',entries:CATEGORIES.map(blankRow)});
const paisa=value=>{
 if(!/^\d+(\.\d{1,2})?$/.test(String(value)))throw new Error('Rate must be a positive number with up to two decimal places.');
 const [whole,fraction='']=String(value).split('.');
 const result=Number(whole)*100+Number(fraction.padEnd(2,'0'));
 if(!Number.isSafeInteger(result)||result>99999999999999)throw new Error('Rate is too large.');
 return result;
};
const rowAmount=row=>{
 if(row.legacyAmount!=null&&row.rate===''&&row.quantity==='')return row.legacyAmount;
 if(row.rate===''||row.quantity==='')return 0;
 const rate=paisa(row.rate),quantity=Number(row.quantity);
 if(!Number.isFinite(quantity)||quantity<=0||quantity>999999999999||!/^\d+(\.\d{1,3})?$/.test(String(row.quantity)))throw new Error('Qty must be greater than zero, with up to three decimal places.');
 return Number((BigInt(rate)*BigInt(Math.round(quantity*1000))+500n)/1000n);
};
const preview=row=>{try{return rowAmount(row)}catch{return 0}};
const display=value=>money(Number(value||0)/100);
const modeLabel=mode=>mode==='UPI'?'UPI':mode==='BILL_TO_COMPANY'?'BTC':mode==='STC'?'STC (Monthly Payment)':mode==='OTHER'?'Other':'Cash';

export default function DailySalesPage(){
 const push=useToast(),runOnce=useSubmissionLock();
 const [viewing,setViewing]=useState(null);
 const [activeFoodSearch,setActiveFoodSearch]=useState(null);
 const [sales,setSales]=useState([]),[menuItems,setMenuItems]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[formError,setFormError]=useState(''),[open,setOpen]=useState(false),[saving,setSaving]=useState(false),[editing,setEditing]=useState(null),[query,setQuery]=useState(''),[page,setPage]=useState(1),[pageSize,setPageSize]=useState(10),[form,setForm]=useState(blank);
 const load=async()=>{setLoading(true);setError('');logs.info('Loading daily sales and food menu items');try{const [salesResponse,foodsResponse]=await Promise.all([dailySalesApi.list(),foodsApi.list({status:'ACTIVE'})]);setSales(salesResponse.data.data.sales||[]);setMenuItems(foodsResponse.data.data.foods||[]);logs.info('Daily sales configuration loaded',{sales:salesResponse.data.data.sales?.length||0,foodItems:foodsResponse.data.data.foods?.length||0})}catch(e){logs.error('Daily sales load failed',{message:errorMessage(e)});setError(errorMessage(e))}finally{setLoading(false)}};
 useEffect(()=>{load()},[]);
 const change=(key,field,value)=>setForm(f=>({...f,entries:f.entries.map(row=>row.key===key?{...row,[field]:value}:row)}));
 const add=category=>{logs.info('Adding food menu sales row',{category});setForm(f=>({...f,entries:[...f.entries,blankRow(category)]}))};
 const selectFood=(key,foodId)=>{if(!foodId){logs.info('Clearing food menu item from sales row');setForm(f=>({...f,entries:f.entries.map(row=>row.key===key?{...row,foodId:'',itemName:'',rate:'',isHistorical:false}:row)}));return}const food=menuItems.find(item=>item.id===foodId);if(!food){logs.error('Selected food menu item was not found',{foodId});return}logs.info('Mapped food menu item to sales row',{foodId:food.id});setForm(f=>({...f,entries:f.entries.map(row=>row.key===key?{...row,foodId:food.id,itemName:food.name,rate:String(food.price??''),isHistorical:false,legacyAmount:null}:row)}));setActiveFoodSearch(null)};
 const searchFood=(key,value)=>setForm(f=>({...f,entries:f.entries.map(row=>row.key===key?{...row,foodId:'',itemName:value,rate:'',isHistorical:false,legacyAmount:null}:row)}));
 const foodMatches=value=>{const term=String(value||'').trim().toLowerCase();if(!term)return[];return menuItems.filter(food=>`${food.name} ${food.category?.name||''}`.toLowerCase().includes(term)).slice(0,8)};
 const remove=key=>setForm(f=>({...f,entries:f.entries.filter(row=>row.key!==key)}));
 const totals=useMemo(()=>form.entries.reduce((a,row)=>{const value=preview(row);a[row.paymentMode]+=value;a.total+=value;return a},{CASH:0,UPI:0,BTC:0,STC:0,OTHER:0,total:0}),[form.entries]);
 const begin=()=>{setEditing(null);setActiveFoodSearch(null);setForm(blank());setFormError('');setOpen(true)};
 const edit=sale=>{
  const entries=(sale.entries||[]).map(row=>({...blankRow(row.category),foodId:row.foodId||'',itemName:row.itemName||row.category,rate:row.rate==null?'':String(Number(row.rate)/100),quantity:row.quantity==null?'':String(row.quantity),paymentMode:row.channel==='BILL_TO_COMPANY'?'BTC':row.channel,legacyAmount:row.rate==null?Number(row.amount):null,isHistorical:!row.foodId,notes:row.notes}));
  for(const category of CATEGORIES)if(!entries.some(row=>row.category===category))entries.push(blankRow(category));
  setEditing(sale.id);setActiveFoodSearch(null);setForm({saleDate:String(sale.saleDate).slice(0,10),notes:sale.notes||'',entries});setFormError('');setOpen(true);
 };
 const save=async event=>{event.preventDefault();await runOnce(async()=>{
  setSaving(true);setFormError('');
  try{
   const entries=form.entries.filter(row=>row.rate!==''||row.quantity!==''||row.legacyAmount!=null||(row.category===FOOD_ITEM_CATEGORY&&row.foodId)).map(row=>{
    const amount=rowAmount(row);
    if(row.legacyAmount!=null&&row.rate===''&&row.quantity==='')return {category:row.category,itemName:row.itemName,channel:row.paymentMode==='BTC'?'BILL_TO_COMPANY':row.paymentMode,amount,rate:null,quantity:null,notes:row.notes};
    if(row.category===FOOD_ITEM_CATEGORY&&!String(row.itemName||'').trim())throw new Error('Enter a food item name for every Other sales row.');
    if(row.category===FOOD_ITEM_CATEGORY&&!row.foodId)logs.info('Saving Other sales row with a manually entered food item',{itemName:row.itemName});
    if(row.category===FOOD_ITEM_CATEGORY&&row.foodId&&!menuItems.some(food=>food.id===row.foodId))throw new Error(`${row.itemName} is inactive or unavailable. Select an active food item.`);
    if(row.rate===''||row.quantity==='')throw new Error(`Enter quantity for ${row.itemName||'the selected food item'}.`);
    return {foodId:row.category===FOOD_ITEM_CATEGORY?(row.foodId||undefined):undefined,itemName:row.category===FOOD_ITEM_CATEGORY?row.itemName:undefined,category:row.category,paymentMode:row.paymentMode,rate:paisa(row.rate),quantity:Number(row.quantity),amount,notes:row.notes};
   });
   if(!entries.length)throw new Error('Add at least one sales row.');
   logs.info('Saving daily sales',{saleDate:form.saleDate,rows:entries.length});
   const body={saleDate:form.saleDate,notes:form.notes,entries,moneyUnit:'PAISA'};
   if(editing)await dailySalesApi.update(editing,body);else await dailySalesApi.create(body);
   push('Daily sales saved','success');setOpen(false);await load();
  }catch(e){const message=e.response?errorMessage(e):e.message;logs.error('Daily sales save failed',{message});setFormError(message);push(message,'error')}finally{setSaving(false)}
 })};
 const filtered=useMemo(()=>sales.filter(row=>[row.saleDate,row.notes,...(row.entries||[]).map(e=>`${e.itemName||e.category} ${e.category} ${modeLabel(e.channel)}`)].join(' ').toLowerCase().includes(query.trim().toLowerCase())),[sales,query]);
 const totalPages=Math.max(1,Math.ceil(filtered.length/pageSize)),safePage=Math.min(page,totalPages);
 useEffect(()=>{setPage(1)},[query,pageSize]);
 const cols=[{key:'saleDate',label:'Date',render:r=>String(r.saleDate).slice(0,10)},{key:'cash',label:'Cash',render:r=>display(r.totals?.cash)},{key:'upi',label:'UPI',render:r=>display(r.totals?.upi)},{key:'btc',label:'BTC',render:r=>display(r.totals?.billToCompany)},{key:'stc',label:'STC (Monthly Payment)',render:r=>display(r.totals?.stc)},{key:'other',label:'Other',render:r=>display(r.totals?.other)},{key:'total',label:'Total',render:r=><strong>{display(r.totals?.total)}</strong>},{key:'actions',label:'Action',render:r=><RowActions label="Sales actions" items={[{label:'View',onClick:()=>setViewing(r)},{label:'Edit',onClick:()=>edit(r)}]}/>}];
 if(loading&&!sales.length)return <Loading label="Loading daily sales..."/>;
 return <><PageHeader title="Daily Sales" actions={<><button className="btn" onClick={load} disabled={loading}><RefreshCw size={16}/>Refresh</button><button className="btn btn-primary" onClick={begin}>Add Daily Sales</button></>}/>{error&&<ErrorState message={error} onRetry={load}/>}
 <section className="panel operational-register daily-sales-register"><div className="stock-filter-grid register-filter-grid daily-sales-filters"><label className="stock-search"><span>Search</span><div><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Date, food item or payment mode"/></div></label><label><span>Rows</span><select value={pageSize} onChange={e=>setPageSize(Number(e.target.value))}>{[10,25,50].map(n=><option key={n}>{n}</option>)}</select></label><span className="record-count">{filtered.length} {filtered.length===1?'record':'records'}</span></div><DataTable label="Daily sales register" columns={cols} rows={filtered.slice((safePage-1)*pageSize,safePage*pageSize)} loading={loading} emptyTitle="No daily sales found"/><div className="daily-sales-pagination"><span>{filtered.length?((safePage-1)*pageSize)+1:0}-{Math.min(safePage*pageSize,filtered.length)} of {filtered.length} records</span><nav className="daily-sales-pagination-controls" aria-label="Daily sales pagination"><button type="button" className="btn btn-sm" disabled={safePage<=1} onClick={()=>setPage(safePage-1)}>Previous</button><span aria-live="polite">Page {safePage} of {totalPages}</span><button type="button" className="btn btn-sm" disabled={safePage>=totalPages} onClick={()=>setPage(safePage+1)}>Next</button></nav></div></section>
 {viewing&&<SalesDetails sale={viewing} onClose={()=>setViewing(null)}/>}
 {open&&<Modal title={editing?'Edit Daily Sales':'Daily Sales Entry'} onClose={()=>!saving&&setOpen(false)} wide><form onSubmit={save} className="daily-sales-form"><fieldset disabled={saving} className="daily-sales-fieldset"><div className="daily-sales-body"><div className="daily-sales-meta"><label><span>Sale Date</span><input type="date" required value={form.saleDate} onChange={e=>setForm(f=>({...f,saleDate:e.target.value}))}/></label><label><span>Notes</span><input maxLength={500} value={form.notes} onChange={e=>setForm(f=>({...f,notes:e.target.value}))}/></label></div>{formError&&<div role="alert" className="form-error">{formError}</div>}
 {[...new Set([...CATEGORIES,...form.entries.map(row=>row.category)])].map(category=><section className="sales-rate-group" key={category}><div className="sales-rate-heading"><h3>{category}</h3><button type="button" className="btn btn-sm" onClick={()=>add(category)}><Plus size={14}/>Add Row</button></div>{category===FOOD_ITEM_CATEGORY?<><div className="sales-rate-header sales-menu-grid"><span>Food Item</span><span>Rate (₹)</span><span>Qty</span><span>Amount</span><span>Payment Mode</span><span/></div>{form.entries.filter(row=>row.category===category).map((row,index)=>{const matches=foodMatches(row.itemName),resultsOpen=activeFoodSearch===row.key&&!row.foodId&&Boolean(row.itemName.trim());return <div className="sales-rate-row sales-menu-grid" key={row.key}><div className="sales-food-search"><span>Food Item</span><input role="combobox" aria-label={`${category} row ${index+1} food item search`} aria-autocomplete="list" aria-expanded={resultsOpen} aria-controls={`food-results-${row.key}`} autoComplete="off" required={!row.isHistorical} value={row.itemName} placeholder="Search food item" onFocus={()=>setActiveFoodSearch(row.key)} onBlur={()=>setActiveFoodSearch(null)} onKeyDown={e=>{if(e.key==='Escape')setActiveFoodSearch(null)}} onChange={e=>searchFood(row.key,e.target.value)}/>{resultsOpen&&<div className="sales-food-results" id={`food-results-${row.key}`} role="listbox">{matches.length?matches.map(food=><button type="button" role="option" aria-selected="false" key={food.id} onMouseDown={e=>{e.preventDefault();selectFood(row.key,food.id)}}><span><strong>{food.name}</strong><small>{food.category?.name||'Food Item'}</small></span><b>{money(food.price)}</b></button>):<div className="sales-food-empty">No matching food items</div>}</div>}</div><label><span>Rate (₹)</span><input aria-label={`${category} row ${index+1} rate`} type="number" min="0" step="0.01" value={row.rate} onChange={e=>change(row.key,'rate',e.target.value)} placeholder={row.legacyAmount!=null?'Not recorded':'0.00'}/></label><label><span>Qty</span><input aria-label={`${category} row ${index+1} quantity`} type="number" min="0.001" step="0.001" value={row.quantity} onChange={e=>change(row.key,'quantity',e.target.value)} placeholder={row.legacyAmount!=null?'Not recorded':'0'}/></label><div className="sales-rate-amount"><span>Amount</span><strong>{display(preview(row))}</strong>{row.legacyAmount!=null&&row.rate===''&&row.quantity===''&&<small>Historical amount</small>}</div><label><span>Payment Mode</span><select aria-label={`${category} row ${index+1} payment mode`} value={row.paymentMode} onChange={e=>change(row.key,'paymentMode',e.target.value)}>{MODES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></label><button type="button" className="icon-btn" aria-label={`Remove ${category} row ${index+1}`} onClick={()=>remove(row.key)}><Trash2 size={16}/></button></div>})}</>:<><div className="sales-rate-header"><span>Rate (₹)</span><span>Qty</span><span>Amount</span><span>Payment Mode</span><span/></div>{form.entries.filter(row=>row.category===category).map((row,index)=><div className="sales-rate-row" key={row.key}><label><span>Rate (₹)</span><input aria-label={`${category} row ${index+1} rate`} type="number" min="0" step="0.01" value={row.rate} onChange={e=>change(row.key,'rate',e.target.value)} placeholder={row.legacyAmount!=null?'Not recorded':'0.00'}/></label><label><span>Qty</span><input aria-label={`${category} row ${index+1} quantity`} type="number" min="0.001" step="0.001" value={row.quantity} onChange={e=>change(row.key,'quantity',e.target.value)} placeholder={row.legacyAmount!=null?'Not recorded':'0'}/></label><div className="sales-rate-amount"><span>Amount</span><strong>{display(preview(row))}</strong>{row.legacyAmount!=null&&row.rate===''&&row.quantity===''&&<small>Historical amount</small>}</div><label><span>Payment Mode</span><select aria-label={`${category} row ${index+1} payment mode`} value={row.paymentMode} onChange={e=>change(row.key,'paymentMode',e.target.value)}>{MODES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></label><button type="button" className="icon-btn" aria-label={`Remove ${category} row ${index+1}`} onClick={()=>remove(row.key)}><Trash2 size={16}/></button></div>)}</>}<div className="sales-rate-subtotal">{category} Total: <strong>{display(form.entries.filter(row=>row.category===category).reduce((total,row)=>total+preview(row),0))}</strong></div></section>)}
 </div><aside className="daily-sales-summary sales-payment-summary">{[...MODES,['total','Total Sales']].map(([key,label])=><div key={key}><span>{label}</span><strong>{display(totals[key])}</strong></div>)}</aside><div className="modal-actions"><button type="button" className="btn" onClick={()=>setOpen(false)}>Cancel</button><button className="btn btn-primary">{saving?'Saving...':'Save Daily Sales'}</button></div></fieldset></form></Modal>}</>;
}

function SalesDetails({sale,onClose}){
 const columns=[{key:'itemName',label:'Food Item',render:r=>r.itemName||r.category},{key:'category',label:'Category'},{key:'rate',label:'Rate',render:r=>r.rate==null?'Not recorded':display(r.rate)},{key:'quantity',label:'Qty',render:r=>r.quantity??'Not recorded'},{key:'amount',label:'Amount',render:r=>display(r.amount)},{key:'channel',label:'Payment Mode',render:r=>modeLabel(r.channel)}];
 return <Modal title="View Daily Sales" onClose={onClose} wide footer={<button type="button" className="btn" onClick={onClose}>Close</button>}><p><strong>Date:</strong> {String(sale.saleDate).slice(0,10)}</p>{sale.notes&&<p>{sale.notes}</p>}<DataTable label="Daily sales details" columns={columns} rows={sale.entries||[]}/><aside className="daily-sales-summary sales-payment-summary">{[['cash','Cash'],['upi','UPI'],['billToCompany','BTC'],['stc','STC (Monthly Payment)'],['other','Other'],['total','Total']].map(([key,label])=><div key={key}><span>{label}</span><strong>{display(sale.totals?.[key])}</strong></div>)}</aside></Modal>;
}
