const {app,BrowserWindow,ipcMain,shell}=require('electron');
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const {Client}=require('minecraft-launcher-core');
const {Auth}=require('msmc');
const {ensureJava,verifiedDownload}=require('./runtime');
const {prepareMods}=require('./performance');
const catalog=require('./catalog');
const {reuseAssets}=require('./cache');
let win,account,busy=false;
const root=path.join(os.homedir(),'.jjfooxclient','game');
function status(s){win?.webContents.send('status',s)}
async function json(url){const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status+' al descargar metadatos');return r.json()}
async function download(url,file){const r=await fetch(url);if(!r.ok)throw Error('Descarga HTTP '+r.status);await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,Buffer.from(await r.arrayBuffer()))}
app.whenReady().then(()=>{win=new BrowserWindow({width:1100,height:720,minWidth:850,minHeight:620,backgroundColor:'#14243D',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}});win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.loadFile('index.html')});
app.on('window-all-closed',()=>app.quit());
ipcMain.handle('login',async()=>{if(busy)throw Error('Operación en curso');busy=true;try{const auth=new Auth('select_account');const manager=await auth.launch('electron');account=await manager.getMinecraft();const a=account.mclc();return a.name}finally{busy=false}});
ipcMain.handle('folder',async()=>{await fs.mkdir(root,{recursive:true});return shell.openPath(root)});
ipcMain.handle('launch',async(_,ram)=>{if(busy)throw Error('Operación en curso');if(!account)throw Error('Inicia sesión con Microsoft primero');if(!Number.isInteger(ram)||ram<2||ram>16)throw Error('RAM inválida');busy=true;try{const javaPath=await ensureJava(path.dirname(root),status);status('Preparando Fabric 1.21.11…');const version='1.21.11',loader='0.18.1';const profile=await json(`https://meta.fabricmc.net/v2/versions/loader/${version}/${loader}/profile/json`);const dir=path.join(root,'versions',profile.id);await fs.mkdir(dir,{recursive:true});await fs.writeFile(path.join(dir,profile.id+'.json'),JSON.stringify(profile));const mods=path.join(root,'mods');await fs.mkdir(mods,{recursive:true});await fs.copyFile(path.join(__dirname,'assets','JJFOOX-Client-0.5.0.jar'),path.join(mods,'JJFOOX-Client-0.5.0.jar'));for(const old of ['0.1.0','0.4.0'])await fs.rm(path.join(mods,'JJFOOX-Client-'+old+'.jar'),{force:true});const api=await json('https://api.modrinth.com/v2/project/fabric-api/version?loaders=%5B%22fabric%22%5D&game_versions=%5B%221.21.11%22%5D');const release=api.find(v=>v.version_type==='release');if(!release)throw Error('Fabric API compatible no encontrada');const file=release.files.find(f=>f.primary)||release.files[0];await verifiedDownload(file.url,path.join(mods,'jjfoox-fabric-api.jar'),file.hashes.sha512,status,'Fabric API');await prepareMods(root,status);await reuseAssets(root,status);status('Descargando archivos del juego…');const client=new Client();client.on('progress',p=>status(`Descargando ${p.type||'archivos'}: ${p.task||0}/${p.total||0}`));client.on('close',code=>{busy=false;status('Minecraft cerrado ('+code+')')});let launchError='';client.on('error',e=>{launchError=String(e?.message||e||'Error desconocido');busy=false;status('Error al iniciar Minecraft: '+launchError)});client.on('data',e=>{const line=String(e);if(/exception|error|failed/i.test(line))status('Minecraft: '+line.slice(0,350))});const proc=await client.launch({authorization:account.mclc(),root,version:{number:version,type:'release',custom:profile.id},memory:{min:'1G',max:ram+'G'},javaPath});if(!proc)throw Error(launchError||'Minecraft no devolvió un proceso. Revisa la carpeta logs del juego.');status('Proceso de Minecraft iniciado');return true}catch(e){busy=false;throw e}});

ipcMain.handle('search',(_,type,q)=>catalog.search(type,q));
ipcMain.handle('installed',(_,type)=>catalog.installed(root,type));
ipcMain.handle('install',async(_,type,id)=>{if(busy)throw Error('Minecraft u otra operación en curso');busy=true;try{return await catalog.install(root,type,id,status)}finally{busy=false}});
