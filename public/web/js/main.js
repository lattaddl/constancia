// Arranque de la app (se carga último)
draw();if(ok)sb.auth.onAuthStateChange((ev,s)=>setTimeout(()=>{if(ev==='PASSWORD_RECOVERY')recup=true;sesion(s);if(recup)draw()}));
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
