export const idOf=(x)=>x?.id||'';

const currencyFormatter=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
const dateFormatter=new Intl.DateTimeFormat('en-IN',{dateStyle:'medium'});
const dateTimeFormatter=new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short'});

const finite=value=>{if(value===null||value===undefined||value==='')return null;const n=typeof value==='number'?value:Number(String(value).trim());return Number.isFinite(n)?n:null};
const validDate=value=>{if(!value)return null;const d=value instanceof Date?value:new Date(value);return Number.isNaN(d.getTime())?null:d};

export const money=(value)=>{const n=finite(value);return n===null?'—':currencyFormatter.format(n)};
export const formatCurrency=money;
export const dateTime=(value)=>{const d=validDate(value);return d?dateTimeFormatter.format(d):'—'};
export const formatDateTime=dateTime;
export const dateOnly=(value)=>{const d=validDate(value);return d?dateFormatter.format(d):'—'};
export const formatDate=dateOnly;
export const unwrap=(response,key)=>response?.data?.data?.[key];
const unsafeServerMessage=(value)=>{
  if(typeof value!=='string')return true;
  const text=value.trim();
  if(!text)return true;
  // Never surface implementation details even if an unexpected backend error includes them.
  return /(prisma|postgres|postgresql|sqlstate|stack trace|node_modules|\bat |\bselect\b.+\bfrom\b|\binsert\b.+\binto\b|\bupdate\b.+\bset\b|\bdelete\b.+\bfrom\b)/i.test(text);
};
export const errorMessage=(error)=>{
  const data=error?.response?.data;
  if(error?.code==='ERR_NETWORK'||(!error?.response&&error?.request))return 'Unable to reach the server. Please check the backend connection and try again.';
  const candidates=[
    typeof data?.message==='string'?data.message:null,
    Array.isArray(data?.details)?data.details.find(x=>typeof x?.msg==='string')?.msg:null,
    Array.isArray(data?.errors)?data.errors.map(x=>x?.msg).filter(Boolean).join(', '):null,
  ];
  const safe=candidates.find(value=>value&&!unsafeServerMessage(value));
  return safe||'Something went wrong. Please try again.';
};
