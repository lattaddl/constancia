// Semana y mes
function semana(){const ini=-((new Date().getDay()+6)%7);return `<div class="cal">${[0,1,2,3,4,5,6].map(i=>{const d=hace(ini+i);return celda(d,`<small>${'LMMJVSD'[i]}</small><b>${d.getDate()}</b>`)}).join('')}</div>`}
function mesCal(){const y=month.getFullYear(),m=month.getMonth();let c=[...'LMMJVSD'].map(x=>`<small>${x}</small>`).join('')+'<span></span>'.repeat((new Date(y,m,1).getDay()+6)%7);
for(let n=1;n<=new Date(y,m+1,0).getDate();n++)c+=celda(new Date(y,m,n,12));
return `<div class="f"><button data-m="-1" style="flex:0 0 48px" aria-label="Mes anterior">‹</button><h2 style="text-align:center;margin:0">${month.toLocaleDateString('es-AR',{month:'long',year:'numeric'})}</h2><button data-m="1" style="flex:0 0 48px" aria-label="Mes siguiente">›</button></div><br><div class="cal">${c}</div><br>${Object.keys(COL).map(s=>`<small><i style="background:${COL[s]}"></i> ${nombre(s)} </small>`).join('')}<br><small>Borde claro: toca gimnasio.</small>`}
