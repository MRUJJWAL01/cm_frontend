import {createContext,useCallback,useContext} from 'react';
import {ToastContainer,toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const C=createContext(null);
export function ToastProvider({children}){
 const show=useCallback((message,type='success')=>{
  const text=String(message|| (type==='error'?'Something went wrong':'Saved successfully'));
  const options={position:'top-right',autoClose:type==='error'?5000:3000,hideProgressBar:false,closeOnClick:true,pauseOnHover:true,draggable:true};
  if(type==='error') toast.error(text,options);
  else if(type==='warning') toast.warning(text,options);
  else if(type==='info') toast.info(text,options);
  else toast.success(text,options);
 },[]);
 return <C.Provider value={show}>{children}<ToastContainer newestOnTop limit={4} theme="light"/></C.Provider>;
}
export const useToast=()=>useContext(C);
