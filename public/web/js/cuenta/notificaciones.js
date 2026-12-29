// Alta de notificaciones y cierre de sesión
async function push(){try{
if(!('PushManager'in window))return alert('Este navegador no admite notificaciones. En iPhone, instalá primero la app en la pantalla de inicio.');
if(await Notification.requestPermission()!=='granted')return alert('El permiso fue rechazado. Podés cambiarlo en los ajustes del teléfono.');
const reg=await navigator.serviceWorker.ready;
const pad='='.repeat((4-CFG.vapid.length%4)%4),raw=atob((CFG.vapid+pad).replace(/-/g,'+').replace(/_/g,'/'));
const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(raw,c=>c.charCodeAt(0))});
const{error}=await sb.from('push').upsert({endpoint:sub.endpoint,user_id:uid,sub:sub.toJSON(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone});if(error)throw error;
reg.showNotification('RedOwn',{body:'Notificaciones activadas.',icon:'img/icono.png'})}catch{alert('No se pudieron activar las notificaciones. Revisá la conexión y la configuración.')}}
async function salir(){await sync();try{const sub=await(await navigator.serviceWorker?.getRegistration())?.pushManager.getSubscription();if(sub){await sb.from('push').delete().eq('endpoint',sub.endpoint);await sub.unsubscribe()}}catch{}await sb.auth.signOut({scope:'local'})}
