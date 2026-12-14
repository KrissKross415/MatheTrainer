const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
let detail=read('matheDetail',{}); const save=()=>localStorage.setItem('matheDetail',JSON.stringify(detail));
function record(k,ok){const v=detail[k]??={right:0,wrong:0};v[ok?'right':'wrong']++;save()}
function backup(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:2,decimal:stats,detail},null,2)],{type:'application/json'}));a.download='MatheTrainer-Sicherung.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const validStat=v=>v&&Number.isSafeInteger(v.right)&&v.right>=0&&Number.isSafeInteger(v.wrong)&&v.wrong>=0;
async function restore(el){try{const v=JSON.parse(await el.files[0].text());if(v.version!==2||!validStat(v.decimal)||!v.detail||typeof v.detail!=='object'||Array.isArray(v.detail)||!Object.values(v.detail).every(validStat))throw Error();if(confirm('Vorhandenen Lernfortschritt ersetzen?')){stats=v.decimal;detail=Object.assign(Object.create(null),v.detail);score();save();alert('Sicherung wiederhergestellt.')}}catch{alert('Ungültige Sicherungsdatei.')}el.value=''}
