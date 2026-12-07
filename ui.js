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
