'use strict';
(function(root){
  const KEY='healthcare-plus-demo-v2';
  const patients=['Alex Morgan (sample)','Taylor Lee (sample)'];
  const doctors=['Dr. Chen (sample)','Dr. Rao (sample)'];
  const types=['Follow-up','Consultation','Routine visit'];
  const recordTypes=['Visit summary','Lab report (fictional)','Care plan (fictional)','Other sample'];
  const roles=['Patient','Clinician','Admin'];
  const date=()=>{const now=new Date();return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');};
  const initial=()=>({version:2,nextId:20,appointments:[
    {id:1,patient:patients[0],doctor:doctors[0],time:'09:00',type:types[0],date:date()},
    {id:2,patient:patients[1],doctor:doctors[1],time:'10:30',type:types[1],date:date()},
    {id:3,patient:patients[0],doctor:doctors[1],time:'13:00',type:types[1],date:date()}],
    tasks:[{id:4,text:'Review sample appointment list',done:false},{id:5,text:'Prepare fictional encounter notes',done:false},{id:6,text:'Review workspace checklist',done:true}],
    users:[{id:7,name:'Alex Morgan',role:'Patient',active:true},{id:8,name:'Taylor Lee',role:'Patient',active:true},{id:9,name:'Dr. Chen',role:'Clinician',active:true},{id:10,name:'Dr. Rao',role:'Clinician',active:false}],
    records:[{id:11,patient:patients[0],title:'Example visit summary',type:recordTypes[0],date:date(),notes:'Fictional example document for exploring the record-management interface.'}],
    messages:[{id:12,thread:doctors[0],sender:'clinical',text:'Welcome to the sample chat. You can switch to the patient workspace to reply.',at:new Date().toISOString()}],
    call:null,notes:[]});
  const text=(value,max)=>typeof value==='string'&&value.trim().length>0&&value.length<=max;
  const id=value=>Number.isSafeInteger(value)&&value>0&&value<Number.MAX_SAFE_INTEGER-1000;
  const validDate=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value+'T00:00:00Z').toISOString().slice(0,10)===value;
  const validTime=value=>typeof value==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
  const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
  const party=value=>value==='patient'||value==='clinical';
  const list=(v,max,check)=>Array.isArray(v)?v.filter(check).slice(0,max):[];
  const at=v=>typeof v==='string'&&v.length<=40&&!Number.isNaN(Date.parse(v));
  function normalize(value){
    if(!value||value.version!==2)return initial();
    const appointments=list(value.appointments,200,a=>a&&id(a.id)&&patients.includes(a.patient)&&doctors.includes(a.doctor)&&types.includes(a.type)&&validDate(a.date)&&validTime(a.time));
    const tasks=list(value.tasks,200,t=>t&&id(t.id)&&text(t.text,160)&&typeof t.done==='boolean');
    const users=list(value.users,200,u=>u&&id(u.id)&&text(u.name,100)&&roles.includes(u.role)&&typeof u.active==='boolean');
    const records=list(value.records,150,x=>x&&id(x.id)&&patients.includes(x.patient)&&text(x.title,120)&&recordTypes.includes(x.type)&&validDate(x.date)&&text(x.notes,2000));
    const messages=list(value.messages,300,m=>m&&id(m.id)&&doctors.includes(m.thread)&&party(m.sender)&&text(m.text,1000)&&at(m.at));
    const notes=list(value.notes,100,n=>n&&id(n.id)&&text(n.title,120)&&text(n.body,2000)&&validDate(n.date));
    const c=value.call;const call=c&&id(c.id)&&doctors.includes(c.thread)&&party(c.from)&&['ringing','active','ended','declined'].includes(c.status)&&at(c.at)?{id:c.id,thread:c.thread,from:c.from,status:c.status,at:c.at}:null;
    const highest=Math.max(0,...[appointments,tasks,users,records,messages,notes].flat().map(x=>x.id),call?.id||0);
    return {version:2,nextId:Math.max(highest+1,id(value.nextId)?value.nextId:1),appointments,tasks,users,records,messages,call,notes};
  }
  function load(storage){try{return normalize(JSON.parse(storage.getItem(KEY)||'null'));}catch{return initial();}}
  function save(storage,state){try{storage.setItem(KEY,JSON.stringify(normalize(state)));return true;}catch{return false;}}
  function conflict(items,entry){return items.some(a=>a.date===entry.date&&(a.doctor===entry.doctor||a.patient===entry.patient)&&Math.abs(minutes(a.time)-minutes(entry.time))<60);}
  function allocate(state){return state.nextId++;}
  const api={KEY,patients,doctors,types,recordTypes,roles,initial,normalize,load,save,conflict,allocate,validDate,validTime,minutes,date,text};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.HealthcareDemoStore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
