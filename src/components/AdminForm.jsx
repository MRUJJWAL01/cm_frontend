import {createContext,useContext,useEffect,useRef,useState} from 'react';
import {validateAdminForm} from '../utils/adminValidation';
const Errors = createContext({});
const logs = console;
export function AdminForm({kind,values,onSubmit,children,serverErrors={},...props}) {
 const [errors,setErrors] = useState({}), root=useRef(null);
 useEffect(()=>{const key=Object.keys(serverErrors)[0];if(key)root.current?.elements.namedItem(key)?.focus()},[serverErrors]);
 return <Errors.Provider value={{...errors,...serverErrors}}><form ref={root} {...props} noValidate onSubmit={event => {
  const next = validateAdminForm(kind,values);
  for (const select of event.currentTarget.querySelectorAll('select[name]')) if (values[select.name] && !Array.from(select.options).some(option => option.value === values[select.name] && !option.disabled)) next[select.name] = 'Select an available record.';
  setErrors(next);
  if (Object.keys(next).length) { event.preventDefault(); logs.error('Form validation failed', {kind,fields:Object.keys(next)}); event.currentTarget.elements.namedItem(Object.keys(next)[0])?.focus(); return; }
  logs.info('Form validation passed', {kind}); onSubmit(event);
 }}>{children}</form></Errors.Provider>;
}
export function Field({label,children,full=false}) {
 const errors = useContext(Errors);
 const child = (Array.isArray(children) ? children : [children]).find(item => item?.props?.name);
 const error = errors[child?.props?.name];
 return <label className={full ? 'full' : ''}><span>{label}</span>{children}{error && <small className="form-error" role="alert">{error}</small>}</label>;
}
