import {useEffect,useState} from 'react';
export default function useCooldown(sec=60){const [left,setLeft]=useState(sec);
useEffect(()=>{if(left<=0)return;const t=setTimeout(()=>setLeft(l=>l-1),1000);return()=>clearTimeout(t)},[left]);
return {left,restart:()=>setLeft(sec)}}