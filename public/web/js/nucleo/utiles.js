// Funciones generales: DOM, fechas y texto
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const date=k=>new Date(k+'T12:00'),fmt=k=>date(k).toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
