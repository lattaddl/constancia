// Estado global y cliente de Supabase
let user=null,uid=null,D,view='inicio',sel=key(new Date()),month=date(sel),tipo='barra',estado='',timer,recup=false;
const ok=window.supabase&&CFG.url.startsWith('https');
const sb=ok?supabase.createClient(CFG.url,CFG.key):null;
const blank=()=>({t:0,gym:[1,3,5],aviso:'09:00',mov:{},dias:{}});
