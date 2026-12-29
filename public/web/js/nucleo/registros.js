// Lectura y escritura de los registros de cada día
const day=(k=sel)=>D.dias[k]||{};
const edit=()=>{const d=D.dias[sel]??={};d.t=Date.now();return d};
const list=(n,k=sel)=>day(k)[n]||[];
const toca=k=>(D.gym.includes(date(k).getDay())&&!D.mov[k])||Object.values(D.mov).includes(k);
