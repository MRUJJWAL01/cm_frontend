import {createContext,useCallback,useContext,useEffect,useMemo,useState} from 'react';
import {canteensApi} from '../services/domainApi';
import {setActiveCanteenId} from '../services/api';
import {useAuth} from './AuthContext';
const CanteenContext=createContext(null);
export function CanteenProvider({children}){const {user,isAuthenticated}=useAuth();const [canteens,setCanteens]=useState([]);const [activeId,setActiveId]=useState('');
 const load=useCallback(async()=>{if(!isAuthenticated){setCanteens([]);setActiveId('');setActiveCanteenId(null);return}try{const r=await canteensApi.list();const xs=(r.data?.data?.canteens||[]).filter(x=>x.status==='ACTIVE');setCanteens(xs);const saved=localStorage.getItem('activeCanteenId');const next=xs.some(x=>x.id===saved)?saved:(xs[0]?.id||'');setActiveId(next);setActiveCanteenId(next);if(next)localStorage.setItem('activeCanteenId',next)}catch{setCanteens([]);setActiveId('');setActiveCanteenId(null)}},[isAuthenticated,user?.id]);
 useEffect(()=>{load()},[load]);const selectCanteen=useCallback(id=>{if(!canteens.some(x=>x.id===id))return;setActiveId(id);setActiveCanteenId(id);localStorage.setItem('activeCanteenId',id)},[canteens]);const activeCanteen=canteens.find(x=>x.id===activeId)||null;const value=useMemo(()=>({canteens,activeCanteen,activeCanteenId:activeId,selectCanteen,reloadCanteens:load}),[canteens,activeCanteen,activeId,selectCanteen,load]);return <CanteenContext.Provider value={value}>{children}</CanteenContext.Provider>}
export const useCanteen=()=>{const x=useContext(CanteenContext);if(!x)throw new Error('useCanteen must be inside CanteenProvider');return x};
