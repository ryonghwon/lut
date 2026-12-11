const {app,BrowserWindow,ipcMain,dialog,shell,safeStorage,Menu}=require('electron');
const path=require('node:path'),fs=require('node:fs/promises');
app.setPath('userData',path.join(app.getPath('appData'),'look-studio'));
let win;
const photos=[
 {id:'photo-1441974231531-c6227db76b6e',name:'Forest light',author:'Sebastian Unrau',link:'https://unsplash.com/photos/sp-p7uuT0tw'},
 {id:'photo-1470770841072-f978cf4d019e',name:'Lake & mountain',author:'Unsplash',link:'https://unsplash.com'},
 {id:'photo-1473448912268-2022ce9509d8',name:'Green canopy',author:'Unsplash',link:'https://unsplash.com'},
 {id:'photo-1500534623283-312aade485b7',name:'Open landscape',author:'Unsplash',link:'https://unsplash.com'},
 {id:'photo-1464822759023-fed622ff2c3b',name:'Mountain study',author:'Unsplash',link:'https://unsplash.com'},
 {id:'photo-1518837695005-2083093ee35b',name:'Ocean light',author:'Unsplash',link:'https://unsplash.com'}
];
let last=-1;
const keyPath=()=>path.join(app.getPath('userData'),'unsplash-key.bin');
async function apiKey(){try{return safeStorage.decryptString(await fs.readFile(keyPath()));}catch{return process.env.UNSPLASH_ACCESS_KEY||'';}}
async function json(url,key){const r=await fetch(url,{headers:{Authorization:'Client-ID '+key,'Accept-Version':'v1'},signal:AbortSignal.timeout(12000)});if(!r.ok)throw new Error(r.status===401?'Unsplash Access Key를 확인해 주세요.':'Unsplash 응답 오류 ('+r.status+')');return r.json();}
function trusted(event){if(event.sender!==win.webContents||event.senderFrame!==win.webContents.mainFrame)throw Error('Untrusted sender');}
app.whenReady().then(()=>{
 Menu.setApplicationMenu(null);
 win=new BrowserWindow({width:1440,height:1000,minWidth:1080,minHeight:760,backgroundColor:'#ffffff',title:'LUT',show:false,webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true}});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',e=>e.preventDefault());
 win.loadFile('src/index.html');win.once('ready-to-show',()=>win.show());
 ipcMain.handle('random-photo',async e=>{trusted(e);const key=await apiKey();if(key){const p=await json('https://api.unsplash.com/photos/random?orientation=landscape&content_filter=high',key);return {url:p.urls.regular,name:p.alt_description||'Unsplash photo',author:p.user.name,link:p.user.links.html+'?utm_source=look_studio&utm_medium=referral',photoLink:p.links.html,download:p.links.download_location,mode:'api'};}let next;do{next=Math.floor(Math.random()*photos.length)}while(next===last);last=next;const p=photos[next];return {...p,url:'https://images.unsplash.com/'+p.id+'?auto=format&fit=max&w=1600&q=85',mode:'collection'};});
 ipcMain.handle('key-status',async e=>{trusted(e);return Boolean(await apiKey());});
 ipcMain.handle('save-key',async(e,key)=>{trusted(e);if(typeof key!=='string'||key.length>200)throw Error('잘못된 키입니다.');key=key.trim();if(!key){await fs.rm(keyPath(),{force:true});return false;}if(!safeStorage.isEncryptionAvailable())throw Error('이 컴퓨터에서 암호화 저장을 사용할 수 없습니다.');await json('https://api.unsplash.com/photos/random?content_filter=high',key);await fs.writeFile(keyPath(),safeStorage.encryptString(key));return true;});
 ipcMain.handle('open-image',async e=>{trusted(e);const r=await dialog.showOpenDialog(win,{properties:['openFile'],filters:[{name:'Images',extensions:['png','jpg','jpeg','webp']}]});if(r.canceled)return null;const p=r.filePaths[0];const stat=await fs.stat(p);if(stat.size>50*1024*1024)throw Error('50MB 이하 이미지를 선택해 주세요.');const ext=path.extname(p).slice(1).toLowerCase();return {name:path.basename(p),url:'data:image/'+(ext==='jpg'?'jpeg':ext)+';base64,'+(await fs.readFile(p)).toString('base64')};});
 ipcMain.handle('save-image',async(e,p)=>{trusted(e);if(!p||!['lut','preview'].includes(p.kind)||typeof p.data!=='string'||p.data.length>30000000)throw Error('잘못된 이미지입니다.');const match=p.data.match(/^data:image\/(png|jpeg);base64,([A-Za-z0-9+/=]+)$/);if(!match)throw Error('잘못된 파일 형식입니다.');const bytes=Buffer.from(match[2],'base64');if(p.kind==='lut'&&(match[1]!=='png'||bytes.length<24||bytes.readUInt32BE(16)!==1024||bytes.readUInt32BE(20)!==32))throw Error('LUT 크기가 올바르지 않습니다.');const name=String(p.name||'My_Look').replace(/[\\/:*?"<>|\x00-\x1f]/g,'_');const r=await dialog.showSaveDialog(win,{defaultPath:path.join(app.getPath('downloads'),name),filters:[{name:match[1]==='png'?'PNG':'JPEG',extensions:[match[1]==='png'?'png':'jpg']}]});if(r.canceled)return false;await fs.writeFile(r.filePath,bytes);if(p.kind==='preview'&&p.download){try{const u=new URL(p.download);if(u.hostname==='api.unsplash.com'&&/^\/photos\/[^/]+\/download$/.test(u.pathname))await json(u.href,await apiKey());}catch{}}return true;});
 ipcMain.handle('open-link',async(e,url)=>{trusted(e);const u=new URL(url);if(u.protocol==='https:'&&(u.hostname==='unsplash.com'||u.hostname.endsWith('.unsplash.com')))await shell.openExternal(u.href);});
});
app.on('window-all-closed',()=>app.quit());
