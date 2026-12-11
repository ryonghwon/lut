const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('desktop',{
 randomPhoto:()=>ipcRenderer.invoke('random-photo'),
 openImage:()=>ipcRenderer.invoke('open-image'),
 saveImage:p=>ipcRenderer.invoke('save-image',p),
 keyStatus:()=>ipcRenderer.invoke('key-status'),
 saveKey:key=>ipcRenderer.invoke('save-key',key),
 openLink:url=>ipcRenderer.invoke('open-link',url)
});
