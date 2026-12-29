// Registro, inicio de sesión y recuperación de clave
const msg=t=>{const e=$('#err');if(e)e.textContent=t};
async function auth(modo){if(!ok)return;const email=$('#em')?.value.trim(),password=$('#k')?.value;
if(modo==='new'){const{error}=await sb.auth.updateUser({password});if(error)return msg('No se pudo cambiar la clave. Probá con una de 8 o más caracteres.');recup=false;return draw()}
if(!email)return msg('Escribí tu correo.');
if(modo==='rec'){const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});return msg(error?'No se pudo enviar el correo.':'Revisá tu correo para cambiar la clave.')}
if(password.length<8)return msg('La clave necesita 8 o más caracteres.');
const{data,error}=modo==='up'?await sb.auth.signUp({email,password,options:{data:{usuario:$('#u').value.trim()},emailRedirectTo:location.origin+location.pathname}}):await sb.auth.signInWithPassword({email,password});
if(error)return msg(modo==='up'?'No se pudo crear la cuenta: '+error.message:'No se pudo entrar. Revisá correo y clave, y que hayas confirmado la cuenta.');
if(!data.session)msg('Te mandamos un correo para confirmar la cuenta.')}
function sesion(s){const id=s?.user.id||null;if(id===uid)return;uid=id;user=id&&(s.user.user_metadata.usuario||s.user.email);view='inicio';if(id){D=read('c:u:'+id,blank());sync()}draw()}
