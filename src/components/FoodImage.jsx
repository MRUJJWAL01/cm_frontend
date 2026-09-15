import {useState} from 'react';
import foodPlaceholder from '../assets/food-placeholder.svg';

export default function FoodImage({src,alt='',className,loading='lazy'}){
  const [failed,setFailed]=useState(false);
  const usable=typeof src==='string'&&src.trim()&&!failed;
  return <img className={className} src={usable?src:foodPlaceholder} alt={alt} loading={loading} onError={()=>setFailed(true)}/>;
}
