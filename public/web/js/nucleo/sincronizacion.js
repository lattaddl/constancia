// Guardado en el teléfono y sincronización con la nube
const local=()=>{try{localStorage.setItem('c:u:'+uid,JSON.stringify(D))}catch{alert('No hay espacio en el teléfono para guardar.')}};
const later=()=>{clearTimeout(timer);timer=setTimeout(sync,1500)};
const save=()=>{local();later()};
const conf=()=>{D.t=Date.now();save()};
function merge(a,b){if(!b)return a;const r={...(b.t>a.t?b:a),dias:{...a.dias}};for(const k in b.dias)if(!r.dias[k]||b.dias[k].t>r.dias[k].t)r.dias[k]=b.dias[k];return r}
async function sync(){if(!uid)return;const id=uid;try{
const{data,error}=await sb.from('datos').select('data').eq('user_id',id).maybeSingle();if(error)throw error;if(id!==uid)return;
const antes=JSON.stringify(D);D=merge(D,data?.data);local();
const res=await sb.from('datos').upsert({user_id:id,data:D});if(res.error)throw res.error;
estado='Respaldado en la nube';if(antes!==JSON.stringify(D)&&!document.activeElement.matches('input,textarea'))draw()}catch{estado='Sin conexión: se subirá más tarde'}
const e=$('#st');if(e)e.textContent=estado}
addEventListener('online',sync);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
