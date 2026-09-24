const logs=console;
const PREFIX='+91';
const mobileDigits=value=>String(value||'').replace(/^\+91/,'').replace(/\D/g,'').slice(0,10);
const mobileDisplay=value=>PREFIX+mobileDigits(value);
export default function MobileInput({value,onChange,name='mobile',...props}){
 return <input {...props} name={name} type="tel" inputMode="tel" autoComplete="tel" maxLength={13} value={mobileDisplay(value)} onChange={event=>{const next=PREFIX+mobileDigits(event.target.value);logs.info('Mobile country code applied',{name});onChange(next===PREFIX?'':next)}}/>;
}
