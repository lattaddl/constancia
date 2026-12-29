// Formularios y resumen del día
const resumen=()=>Object.keys(COL).filter(s=>day()[s]?.length).map(s=>`<p style="color:${COL[s]};margin:10px 0 0">${nombre(s)}</p>`+(s==='diario'?`<p>${esc(day().diario)}</p>`:rows(s))).join('')||'<p class="m">Este día está en blanco.</p>';
const gymForm=()=>`<div class="tipos">${Object.keys(ICON).map(k=>`<button data-t="${k}" class="${k===tipo?'sel':''}" style="padding:8px 0">${icon(k)}<br><small style="color:inherit;font-size:10px">${k}</small></button>`).join('')}</div>
<input id="n" placeholder="Nombre del ejercicio"><div class="num"><span id="kg">20</span> kg</div><input type="range" id="w" min="0" max="300" step="2.5" value="20" aria-label="Peso">
<div class="f"><label>Series<input id="s" type="number" value="3" min="1"></label><label>Repeticiones<input id="r" type="number" value="10" min="1"></label></div><button class="cta" data-ej>Guardar ejercicio</button>`;
const diario=()=>`<textarea id="di" placeholder="¿Qué pasó y cómo te afectó?">${esc(day().diario||'')}</textarea><small>Se guarda mientras escribís.</small>`;
const anotar=n=>`<input id="t" placeholder="${HINT[n]}" aria-label="${SEC[n]}"><button class="cta" data-add="${n}">Anotar</button>`;
