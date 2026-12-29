// Indicadores, gráfico y próximas fechas
function stats(){let t=0,h=0,racha=0;const hoy=new Date().getDate();for(let n=1-hoy;n<=0;n++){const k=key(hace(n));if(toca(k)){t++;if(list('ej',k).length)h++}}
for(let n=0;n>-365;n--){const k=key(hace(n));if(!toca(k))continue;if(list('ej',k).length)racha++;else if(n)break}
const tar=list('tareas',key(new Date()));const p=t?Math.round(h/t*100):0;
return panel('p3 dato','Constancia',`<div class="anillo" style="--v:${p}%"><b>${p}%</b></div><small>${h} de ${t} días este mes</small>`)+panel('p3 dato','Racha',`<div class="big">${racha}</div><small>entrenamientos seguidos</small>`)+panel('p3 dato','Tareas de hoy',`<div class="num">${tar.filter(x=>x.ok).length}/${tar.length}</div><small>completadas</small>`)+panel('p3 dato','Total',`<div class="num">${Object.keys(D.dias).filter(k=>list('ej',k).length).length}</div><small>días entrenados</small>`)}
function volumen(){const v=[-6,-5,-4,-3,-2,-1,0].map(n=>{const d=hace(n);return[d,list('ej',key(d)).reduce((a,x)=>a+x.kg*x.s*x.r,0)]});const max=Math.max(1,...v.map(x=>x[1]));
return `<div class="bars">${v.map(([d,x])=>`<div><small>${x||''}</small><u style="height:${x/max*75}%"></u><small>${d.toLocaleDateString('es-AR',{weekday:'short'})}</small></div>`).join('')}</div><small>kg levantados (peso × series × repeticiones)</small>`}
function proximos(){let h='';for(let i=0;i<14;i++){const d=hace(i);for(const x of list('escuela',key(d)))h+=`<div class="r"><span>${esc(x.t)}<br><small>${fmt(key(d))}</small></span></div>`}return h||'<p class="m">Sin fechas en los próximos 14 días.</p>'}
