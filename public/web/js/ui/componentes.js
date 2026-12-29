// Piezas reutilizables: filas, paneles y celdas
const rows=(n,k=sel)=>list(n,k).map((x,i)=>`<div class="r">${n==='ej'?icon(x.tipo):''}${n==='tareas'?`<input type="checkbox" style="width:24px" data-c="${i}" ${x.ok?'checked':''}>`:''}<span>${esc(txt(n,x))}</span><button data-del="${n}:${i}" aria-label="Borrar">✕</button></div>`).join('')||'<p class="m">Nada anotado todavía.</p>';
const panel=(c,t,h)=>`<div class="${c}">${t?`<h2>${t}</h2>`:''}${h}</div>`;
const dayInput=()=>`<input type="date" id="day" value="${sel}" aria-label="Día">`;
const nombre=s=>s==='ej'?'Gimnasio':SEC[s];
const dots=k=>Object.keys(COL).map(s=>day(k)[s]?.length?`<i style="background:${COL[s]}" title="${nombre(s)}"></i>`:'').join('');
const celda=(d,label)=>{const k=key(d);return `<button data-k="${k}" class="${k===sel?'sel':''} ${toca(k)?'toca':''} ${k===key(new Date())?'hoy':''}">${label??d.getDate()}<span class="puntos">${dots(k)}</span></button>`};
const hace=n=>{const d=date(key(new Date()));d.setDate(d.getDate()+n);return d};
