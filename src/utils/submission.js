import {useCallback,useRef} from 'react';

// Synchronous lock: React state alone updates on the next render, so a rapid
// second click can otherwise enter the handler before a disabled button paints.
export function useSubmissionLock(){
  const locked=useRef(false);
  return useCallback(async action=>{
    if(locked.current)return {skipped:true};
    locked.current=true;
    try{return {skipped:false,value:await action()};}
    finally{locked.current=false;}
  },[]);
}
