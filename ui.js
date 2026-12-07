const $ = id => document.getElementById(id);
const status = s => $('status').textContent = s;
const setPlayer = (name) => {
  const playerName = name && String(name).trim() ? String(name).trim() : 'Invitado';
  $('playerName').textContent = playerName;
  $('sessionState').textContent = playerName === 'Invitado' ? 'No iniciada' : 'Activa';
  $('login').textContent = playerName === 'Invitado' ? 'Iniciar sesión Microsoft' : playerName;
  const body = $('skinRender');
  body.src = `https://mc-heads.net/body/${encodeURIComponent(playerName)}/right`;
  body.onerror = () => { body.onerror = null; body.src = 'https://mc-heads.net/body/Steve/right'; };
};
window.jj.status(status);
setPlayer('Invitado');

async function run(button, fn){
  button.disabled = true;
  try{
    await fn();
  }catch(e){
    status(String(e.message || e).replace(/^Error invoking remote method .*?: Error: /,''));
  }finally{
    button.disabled = false;
  }
}

$('login').onclick = () => run($('login'), async () => {
  status('Abriendo Microsoft…');
  const name = await window.jj.login();
  setPlayer(name);
  status('Sesión iniciada como ' + name);
});

$('play').onclick = () => run($('play'), () => window.jj.launch(Number($('ram').value)));
$('folder').onclick = () => window.jj.folder();
$('settings').onclick = () => $('ram').focus();
$('home').onclick = () => $('play').focus();
let type='shader', generation=0;
function nav(id){document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.id===id));$('homeView').hidden=id!=='home'&&id!=='settings';$('catalogView').hidden=!$('homeView').hidden;}
function node(tag,text){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;}
async function browse(installed=false){const gen=++generation;const current=type;$('results').replaceChildren();$('catalogStatus').textContent='Consultando…';try{const hits=installed?await window.jj.installed(current):await window.jj.search(current,$('query').value);if(gen!==generation)return;$('catalogStatus').textContent=hits.length?`${hits.length} resultados`:'No hay resultados';for(const h of hits){const card=node('article');card.className='catalog-card';if(installed){card.append(node('strong',h));}else{if(h.icon_url&&h.icon_url.startsWith('https://')){const im=node('img');im.src=h.icon_url;card.append(im)}card.append(node('strong',h.title),node('small','Por '+h.author),node('p',h.description),node('small',Number(h.downloads).toLocaleString()+' descargas'));const b=node('button','Instalar');b.onclick=async()=>{b.disabled=true;try{await window.jj.install(current,h.project_id);b.textContent='Instalado';$('catalogStatus').textContent='Instalado. Actívalo dentro de Minecraft.'}catch(e){b.disabled=false;$('catalogStatus').textContent=String(e.message||e)}};card.append(b)}$('results').append(card)}}catch(e){if(gen===generation)$('catalogStatus').textContent=String(e.message||e)}}
function openCatalog(t,id,title,installed=false){type=t;nav(id);$('catalogTitle').textContent=title;$('query').hidden=installed;$('searchBtn').hidden=installed;browse(installed)}
$('shaders').onclick=()=>openCatalog('shader','shaders','Shaders');$('textures').onclick=()=>openCatalog('resourcepack','textures','Texturas');$('modlist').onclick=()=>openCatalog('mod','modlist','Mods instalados',true);$('searchBtn').onclick=()=>browse();$('installedBtn').onclick=()=>browse(true);$('query').onkeydown=e=>{if(e.key==='Enter')browse()};$('home').onclick=()=>{nav('home');$('play').focus()};$('settings').onclick=()=>{nav('settings');$('ram').focus()};
