// Iconos, nombres de secciones y colores

const ICON={polea:'<circle cx="12" cy="6" r="4"/><path d="M8 6v13M16 6v7M5 19h6"/>',mancuerna:'<path d="M7 7v10M4 9v6M17 7v10M20 9v6M7 12h10"/>',barra:'<path d="M1 12h22M5 5v14M19 5v14"/>','máquina':'<path d="M4 21V3h13v5M4 21h16M17 8v7h-7v6"/>','corporal':'<circle cx="12" cy="4" r="2"/><path d="M5 8l7 2 7-2M12 10v5l-4 7M12 15l4 7"/>'};
const icon=t=>`<svg viewBox="0 0 24 24" aria-label="${t}">${ICON[t]||''}</svg>`;
const SEC={inicio:'Inicio',cal:'Calendario',gym:'Gimnasio',hab:'Hábitos',comida:'Alimentación',diario:'Diario',malas:'Malas decisiones',escuela:'Escuela',tareas:'Tareas',cuenta:'Cuenta y copia'};
const COL={ej:'#8fa8ff',hab:'#8fcfa3',comida:'#e0c36a',malas:'#e0776a',escuela:'#c59be0',tareas:'#e9e4d8',diario:'#8d897f'};
const HINT={hab:'Leí 20 páginas, caminé, fútbol…',comida:'Qué comiste',malas:'Qué pasó y qué harías distinto',escuela:'Examen, entrega, feriado…',tareas:'Algo para completar'};
const txt=(n,x)=>n==='ej'?`${x.n}: ${x.kg} kg, ${x.s}×${x.r}`:x.t;
const NAV={inicio:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',cal:'M4 5h16v16H4zM4 10h16M8 2v5M16 2v5',gym:'M2 12h20M6 6v12M18 6v12',hab:'M4 13l5 5L20 6',comida:'M6 2v8a3 3 0 006 0V2M9 13v9M18 2v20M18 2c-3 3-3 9 0 11',diario:'M5 3h14v18H5zM9 8h6M9 12h6',malas:'M12 3l10 18H2zM12 10v4M12 18v0',escuela:'M2 9l10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6',tareas:'M4 4h16v16H4zM8 12l3 3 5-6',cuenta:'M12 4a4 4 0 110 8 4 4 0 010-8zM4 21c2-8 14-8 16 0'};
