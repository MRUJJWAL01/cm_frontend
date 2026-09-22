export const normalizeForm = values => Object.fromEntries(Object.entries(values).map(([key,value]) => [key, typeof value === 'string' ? (['phone','mobile'].includes(key) ? value.trim().replace(/^\+91/, '') : value.trim()) : value]));
export function validateAdminForm(kind, values) {
 const v = normalizeForm(values), errors = {};
 const limits = kind === 'canteen' ? {name:[2,120],siteName:[1,160],address:[0,300],city:[0,100],state:[0,100]} : kind === 'manager' ? {name:[2,80],email:[1,160]} : {name:[2,100],employeeId:[2,50],email:[0,160],department:[0,80],designation:[0,80]};
 for (const [key,[min,max]] of Object.entries(limits)) if ((v[key] || '').length < min || (v[key] || '').length > max) errors[key] = min ? 'Enter ' + min + ' to ' + max + ' characters.' : 'Use at most ' + max + ' characters.';
 if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Enter a valid email address.';
 for (const key of ['phone','mobile']) if (v[key] && !/^[6-9]\d{9}$/.test(v[key])) errors[key] = 'Enter a 10-digit Indian mobile number, optionally prefixed with +91.';
 if (v.pincode && !/^[1-9]\d{5}$/.test(v.pincode)) errors.pincode = 'Enter a valid six-digit pincode.';
 if (v.joinedAt && (!/^\d{4}-\d{2}-\d{2}$/.test(v.joinedAt) || !Number.isFinite(Date.parse(v.joinedAt)) || new Date(v.joinedAt).toISOString().slice(0,10) !== v.joinedAt)) errors.joinedAt = 'Enter a valid calendar date.';
 const statuses = kind === 'manager' ? ['ACTIVE','INACTIVE','SUSPENDED'] : kind === 'staff' ? ['ACTIVE','INACTIVE','ON_LEAVE'] : ['ACTIVE','INACTIVE'];
 if (!statuses.includes(v.status)) errors.status = 'Select a valid status.';
 return errors;
}

export function apiFieldErrors(error,kind){
 const logs=console, data=error?.response?.data, details=data?.details;
 const errors=Object.fromEntries((Array.isArray(details)?details:[]).filter(x=>x.field).map(x=>[x.field,x.message]));
 if(error?.response?.status===409&&!Object.keys(errors).length)errors[kind==='manager'?'email':kind==='staff'?'employeeId':'managerUserId']=data.message;
 if(Object.keys(errors).length)logs.error('Server rejected form fields',{kind,fields:Object.keys(errors)});else logs.info('Server error has no field details',{kind});
 return errors;
}
