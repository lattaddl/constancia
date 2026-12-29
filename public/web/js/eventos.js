// Clics y cambios de la interfaz
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){$('#nav').classList.remove('on');return}const d=b.dataset;
if('menu'in d)return $('#nav').classList.toggle('on');
if('in'in d)return auth('in');if('up'in d)return auth('up');if('rec'in d)return auth('rec');if('new'in d)return auth('new');if('push'in d)return push();if('out'in d)return salir();
if(d.go){view=d.go;$('#nav').classList.remove('on')}
else if(d.k){sel=d.k;month=date(sel)}else if(d.q)rapido=d.q;
else if(d.m)month.setMonth(month.getMonth()+ +d.m,1);
else if(d.g){const i=+d.g;D.gym=D.gym.includes(i)?D.gym.filter(x=>x!==i):[...D.gym,i];conf()}
else if(d.t){document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('sel',x===b));tipo=d.t;return}
else if('mv'in d){const to=$('#to').value;if(!to||toca(to))return alert('Elegí un día en el que no toque gimnasio.');const orig=Object.keys(D.mov).find(k=>D.mov[k]===sel)||sel;delete D.mov[orig];if(to!==orig)D.mov[orig]=to;sel=to;conf()}
else if('ej'in d){const n=$('#n').value.trim();if(!n)return $('#n').focus();(edit().ej??=[]).push({tipo,n,kg:+$('#w').value,s:+$('#s').value,r:+$('#r').value});save()}
else if(d.add){const t=$('#t').value.trim();if(!t)return;(edit()[d.add]??=[]).push({t});save()}
else if(d.del){if(!confirm('¿Borrar este registro?'))return;const[n,i]=d.del.split(':');edit()[n].splice(+i,1);save()}
else if('exp'in d){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='RedOwn-'+key(new Date())+'.json';a.click();return}
draw()});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='w')$('#kg').textContent=t.value;if(t.id==='di'){const d=edit();d.diario=t.value;save()}});
document.addEventListener('change',async e=>{const t=e.target;
if(t.id==='day'&&t.value)sel=t.value;else if(t.id==='aviso'&&t.value){D.aviso=t.value;conf()}
else if(t.dataset.c){edit().tareas[+t.dataset.c].ok=t.checked;save()}
else if(t.id==='imp'){try{const x=JSON.parse(await t.files[0].text());if(!x.dias||!x.mov||!Array.isArray(x.gym))throw 0;if(!confirm('Los días de la copia van a reemplazar a los mismos días de tu cuenta.'))return;for(const k in x.dias)x.dias[k].t=Date.now();D=merge(D,{...x,t:Date.now()});save()}catch{return alert('Ese archivo no es una copia válida.')}}else return;draw()});
