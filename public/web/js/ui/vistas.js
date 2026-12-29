// Contenido de cada pantalla (p3..p12 = ancho del panel)
const V={
inicio(){const q={ej:'Ejercicio',hab:'Hábito',comida:'Comida',tareas:'Tarea',escuela:'Escuela',malas:'Mala decisión',diario:'Diario'};
return panel('p5','',`<div class="big" id="clock"></div><div>${fmt(key(new Date()))}</div><h2 style="margin-top:14px">${toca(key(new Date()))?'Hoy toca gimnasio':'Hoy es descanso'}</h2>`)+panel('p7','Esta semana',semana()+`<p><small>Tocá un día para verlo y anotar en él.</small></p>`)+stats()+
panel('p7','Registrar en '+fmt(sel),`<div class="w">${Object.entries(q).map(([k,n])=>`<button data-q="${k}" class="${k===rapido?'sel':''}">${n}</button>`).join('')}</div>${rapido==='ej'?gymForm():rapido==='diario'?diario():anotar(rapido)}`)+
panel('p5','El día elegido',resumen())+panel('p7','Calendario',mesCal())+panel('p5','Escuela',proximos())+panel('p12','Volumen de la semana',volumen())},
cal:()=>panel('p8','',mesCal())+panel('p4',fmt(sel),resumen()),
gym:()=>panel('p6','Nuevo ejercicio',dayInput()+gymForm())+panel('p6',fmt(sel),rows('ej'))+panel('p6','Días de entrenamiento',`<div class="f">${[...'DLMMJVS'].map((x,i)=>`<button data-g="${i}" class="${D.gym.includes(i)?'sel':''}">${x}</button>`).join('')}</div>${toca(sel)?'<p>Posponer el día elegido</p><div class="f"><input type="date" id="to"><button data-mv>Mover</button></div>':''}`)+panel('p6','Volumen',volumen()),
diario:()=>panel('p8','Cómo fue el día',dayInput()+diario())+panel('p4','Calendario',mesCal()),
cuenta:()=>panel('p6','Cuenta',`<p>${esc(user)}</p><p class="m" id="st">${estado}</p><button data-out>Cerrar sesión</button>`)+panel('p6','Notificaciones',`<label>Hora del aviso diario<input type="time" id="aviso" value="${D.aviso}"></label><button class="cta" data-push>Activar en este teléfono</button>`)+panel('p12','Copia',`<button data-exp>Exportar copia</button><p><label>Restaurar una copia<input type="file" id="imp" accept=".json"></label></p>`)
};
const simple=n=>panel('p7',SEC[n],dayInput()+anotar(n)+rows(n))+panel('p5','Calendario',mesCal());
