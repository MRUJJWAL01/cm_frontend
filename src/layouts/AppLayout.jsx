import {useEffect,useState} from 'react';
import {NavLink,Outlet,useLocation,useNavigate} from 'react-router-dom';
import {LayoutDashboard,ShoppingCart,Utensils,Tags,Users,Boxes,CreditCard,ReceiptText,BarChart3,LogOut,Menu,ChevronLeft,ChevronRight,ChevronDown,Building2,Truck,ClipboardList,FlaskConical,BookOpen,Factory,UserRoundCog,X} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
import {isAdmin} from '../utils/access';
import {useCanteen} from '../context/CanteenContext';

const groups=[
  {label:'Overview',items:[['/dashboard','Dashboard',LayoutDashboard],['/canteens','Canteens',Building2],['/contracts','Contracts',ReceiptText]]},
  {label:'Operations',items:[['/orders','Orders',ShoppingCart],['/inventory','Inventory',Boxes],['/inventory/ledger','Stock Ledger',ClipboardList],['/payments','Payments',CreditCard],['/invoices','Invoices',ReceiptText]]},
  {label:'Menu & People',items:[['/foods','Foods / Menu',Utensils],['/categories','Categories',Tags],['/members','Members',Users]]},
  {label:'Insights',items:[['/reports','Reports',BarChart3]]},
  {label:'Supply & Kitchen',items:[['/purchases','Purchases',ClipboardList],['/suppliers','Suppliers',Truck],['/ingredients','Ingredients',FlaskConical],['/recipes','Recipes',BookOpen],['/production','Production',Factory],['/staff','Staff',UserRoundCog]]},
];
const flat=groups.flatMap(g=>g.items);
const routeMatches=(path,to)=>path===to||path.startsWith(`${to}/`);

export default function AppLayout(){
  const [collapsed,setCollapsed]=useState(false);
  const [mobile,setMobile]=useState(false);
  const {user,logout}=useAuth();
  const {canteens,currentCanteen,currentCanteenId,setCurrent}=useCanteen();
  const navigate=useNavigate();
  const location=useLocation();
  const current=[...flat].sort((a,b)=>b[0].length-a[0].length).find(([path])=>routeMatches(location.pathname,path));
  const title=current?.[1]||'Canteen Operations';
  const visibleGroups=groups.map(group=>({...group,items:group.items.filter(([to])=>(to!=='/members'||isAdmin(user))&&(!['/canteens','/contracts'].includes(to)||isAdmin(user)))})).filter(group=>group.items.length);

  useEffect(()=>{setMobile(false)},[location.pathname]);
  useEffect(()=>{
    if(!mobile)return undefined;
    const onKey=e=>{if(e.key==='Escape')setMobile(false)};
    document.addEventListener('keydown',onKey);document.body.classList.add('nav-open');
    return()=>{document.removeEventListener('keydown',onKey);document.body.classList.remove('nav-open')};
  },[mobile]);

  const signout=async()=>{await logout();navigate('/login',{replace:true})};
  return <div className="app-shell">
    <aside id="primary-navigation" aria-label="Primary navigation" className={`sidebar ${collapsed?'collapsed':''} ${mobile?'mobile-open':''}`}>
      <div className="brand-row"><div className="brand-mark" aria-hidden="true">C</div><div className="brand-copy"><strong>Canteen ERP</strong><span>Operations Console</span></div><button className="sidebar-close" aria-label="Close navigation" onClick={()=>setMobile(false)}><X size={18}/></button></div>
      <div className="scope-card canteen-scope"><Building2 size={17}/><div><span>Active canteen</span>{user?.role==='STAFF'?<strong>{currentCanteen?.name||'Assigned Canteen'}</strong>:<select aria-label="Current canteen" value={currentCanteenId||''} onChange={e=>setCurrent(e.target.value)}>{canteens.map(c=><option key={c.id||c._id} value={c.id||c._id}>{c.companyName} - {c.name}</option>)}</select>}</div></div>
      {/* eslint-disable-next-line no-unused-vars */}<nav className="side-nav">{visibleGroups.map(group=><div className="nav-group" key={group.label}><span className="nav-label">{group.label}</span>{group.items.map(([to,label,Icon])=><NavLink key={to} to={to} className={()=>`side-link ${((to==='/inventory'&&location.pathname!=='/inventory')?false:routeMatches(location.pathname,to))?'active':''}`} aria-current={((to==='/inventory'&&location.pathname!=='/inventory')?false:routeMatches(location.pathname,to))?'page':undefined} title={collapsed?label:undefined}><Icon size={18}/><span>{label}</span></NavLink>)}</div>)}</nav>
      <div className="sidebar-user"><div className="avatar sidebar-avatar">{(user?.name||'A').slice(0,2).toUpperCase()}</div><div><strong>{user?.name||'Admin'}</strong><span>{user?.role||'ADMIN'}</span></div><button className="sidebar-logout" aria-label="Logout" title="Logout" onClick={signout}><LogOut size={16}/></button></div>
      <button className="collapse-control" aria-label={collapsed?'Expand sidebar':'Collapse sidebar'} aria-expanded={!collapsed} onClick={()=>setCollapsed(v=>!v)}>{collapsed?<ChevronRight size={18}/>:<ChevronLeft size={18}/>}<span>Collapse sidebar</span></button>
    </aside>
    {mobile&&<button className="mobile-backdrop" aria-label="Close navigation" onClick={()=>setMobile(false)}/>} 
    <main className={`main-shell ${collapsed?'sidebar-collapsed':''}`}>
      <header className="topbar"><div className="topbar-left"><button className="icon-btn mobile-menu" aria-label="Open navigation" aria-controls="primary-navigation" aria-expanded={mobile} onClick={()=>setMobile(true)}><Menu size={19}/></button><div className="breadcrumb" aria-label="Breadcrumb"><span>Canteen ERP</span><b>/</b><strong>{title}</strong></div></div><div className="top-actions"><div className="user-chip" aria-label={`Signed in as ${user?.name||'Admin'}, ${user?.role||'ADMIN'}`}><div className="avatar">{(user?.name||'A').slice(0,2).toUpperCase()}</div><div><strong>{user?.name||'Admin'}</strong><span>{user?.role||'ADMIN'}</span></div></div></div></header>
      <div className="content"><Outlet key={currentCanteenId||'no-canteen'}/></div>
    </main>
  </div>
}
