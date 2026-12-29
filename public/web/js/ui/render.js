// Dibuja la pantalla actual
let rapido='ej',antes='';
function draw(){
if(!user||recup){$('#nav').hidden=true;$('#v').innerHTML='<div class="login"><img src="img/portada.svg" alt="RedOwn" class="portada"><p class="marca">REDOWN</p><p class="m lema">Tu vida, en tu propio orden.</p>'+(!ok?'<p>No se puede conectar. Revisá tu conexión.</p>':recup?'<input id="k" type="password" placeholder="Nueva clave (8 o más)"><button class="cta" data-new>Guardar clave</button>':'<input id="em" type="email" placeholder="Correo" autocomplete="email"><input id="k" type="password" placeholder="Clave (8 o más)"><input id="u" placeholder="Usuario (solo al crear la cuenta)"><button class="cta" data-in>Entrar</button> <div class="secundarios"><button data-up>Crear cuenta</button><button data-rec>Olvidé mi clave</button></div>')+'<p id="err"></p></div>';antes='';return}
$('#nav').hidden=false;$('#nav').innerHTML='<img src="img/marca.svg" alt="RedOwn" class="marca-nav">'+Object.entries(SEC).map(([k,n])=>`<button data-go="${k}" class="${k===view?'sel':''}"><svg viewBox="0 0 24 24"><path d="${NAV[k]}"/></svg>${n}</button>`).join('');
const x=$('#nav').scrollLeft;
$('#v').className=antes!==view?'enter':'';antes=view;
$('#v').innerHTML=`<header><h1>${view==='inicio'?'Hola, '+esc(user):SEC[view]}</h1><button data-k="${key(new Date())}">Hoy</button></header><div class="tablero">${V[view]?V[view]():simple(view)}</div>`;$('#nav').scrollLeft=x;tick()}
const tick=()=>{const c=$('#clock');if(c)c.textContent=new Date().toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit',hour12:false})};setInterval(tick,1000);
