(() => {
'use strict';
const ROOT='https://raw.githubusercontent.com/SergioOficial/TheGuardian/main/';
const MANIFEST_URL=ROOT+'patches/manifest.json';
const CACHE_KEY='theguardian-patch-cache-v1';
const VERSION_KEY='theguardian-patch-version';
let statusNode=null, button=null, running=false;
function cached(){try{return JSON.parse(localStorage.getItem(CACHE_KEY)||'null')}catch(_){return null}}
function saveCache(data){try{localStorage.setItem(CACHE_KEY,JSON.stringify(data))}catch(_){setStatus('No hay espacio para guardar el parche. Libera espacio e inténtalo de nuevo.');}}
function setStatus(message){if(statusNode)statusNode.textContent=message;}
function ui(){
 const campaign=document.getElementById('campaignView');
 if(!campaign||document.getElementById('patchPanel'))return;
 const panel=document.createElement('div');panel.id='patchPanel';panel.className='notice';panel.style.margin='10px 0 14px';
 panel.innerHTML='<strong>Actualizaciones del juego</strong><p id="patchStatus" style="margin:5px 0 9px">Preparando el actualizador...</p><button id="patchCheck" class="smallbtn">Buscar actualizaciones</button>';
 campaign.insertBefore(panel,campaign.firstChild.nextSibling);
 statusNode=document.getElementById('patchStatus');button=document.getElementById('patchCheck');
 button.addEventListener('click',()=>check(true));
}
function applyPatch(pack){
 if(!pack||typeof pack!=='object')return;
 if(pack.campaignManifest&&Array.isArray(pack.campaignManifest.levels)){
  if(typeof campaignLevels!=='undefined'){campaignLevels=pack.campaignManifest.levels;try{localStorage.setItem('theguardian-campaign-manifest',JSON.stringify(pack.campaignManifest))}catch(_){}}
 }
 if(pack.campaignContent&&Array.isArray(pack.campaignContent.levels)){
  if(typeof campaignContent!=='undefined'){campaignContent=pack.campaignContent;try{localStorage.setItem('theguardian-campaign-content',JSON.stringify(pack.campaignContent))}catch(_){}}
 }
 if(Array.isArray(pack.monsters)&&typeof monsters!=='undefined'){
  monsters.splice(0,monsters.length,...pack.monsters);
 }
 if(typeof renderCampaign==='function')renderCampaign();
 if(typeof renderCollection==='function')renderCollection();
}
async function getJson(url){
 const response=await fetch(url,{cache:'no-store'});
 if(!response.ok)throw new Error('HTTP '+response.status);
 return response.json();
}
async function check(manual){
 if(running)return;running=true;ui();if(button)button.disabled=true;
 try{
  let manifest;
  if(navigator.onLine){
   manifest=await getJson(MANIFEST_URL+'?v='+Date.now());
   if(!Array.isArray(manifest.patches))throw new Error('El manifiesto de parches no es válido.');
   const old=cached()||{version:0,applied:[]};
   const applied=new Set(old.applied||[]);
   const packs=[];
   const pending=manifest.patches.filter(p=>Number(p.version)>Number(old.version||0)).sort((a,b)=>a.version-b.version);
   for(const entry of pending){
    if(!entry.file||!/^patches\/[a-zA-Z0-9._/-]+\.json$/.test(entry.file))throw new Error('Ruta de parche no permitida.');
    const pack=await getJson(ROOT+entry.file+'?v='+Date.now());
    if(Number(pack.version)!==Number(entry.version))throw new Error('La versión del paquete no coincide.');
    packs.push(pack);applied.add(Number(entry.version));
   }
   const allPacks=[...(old.patches||[]),...packs];
   allPacks.forEach(applyPatch);
   const latest=Number(manifest.latestVersion??manifest.version??0);
   saveCache({version:latest,applied:Array.from(applied),manifest,patches:allPacks,updatedAt:new Date().toISOString()});
   localStorage.setItem(VERSION_KEY,String(latest));
   setStatus(pending.length?'Actualización instalada: '+pending.length+' parche(s). Versión '+latest+'.':'El juego está actualizado · versión '+latest+'.');
   if(pending.length&&typeof toast==='function')toast('Parches instalados correctamente.');
  }else{
   const saved=cached();
   if(saved&&Array.isArray(saved.patches)){saved.patches.forEach(applyPatch);setStatus('Sin conexión · contenido guardado, versión '+saved.version+'.');}
   else setStatus('Sin conexión. Los parches se descargarán al conectarte.');
  }
 }catch(error){
  const saved=cached();
  if(saved&&Array.isArray(saved.patches)){saved.patches.forEach(applyPatch);setStatus('No se pudo comprobar el servidor. Se conserva la versión '+saved.version+'.');}
  else setStatus('No se pudo buscar actualizaciones: '+error.message);
 }finally{running=false;if(button)button.disabled=false;}
}
window.TheGuardianPatcher={checkNow:()=>check(true),getVersion:()=>Number(localStorage.getItem(VERSION_KEY)||0)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{ui();check(false)});
else{ui();check(false)}
})();