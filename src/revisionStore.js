import {readCloud,saveCloud} from './cloud/records';
export function revisionStore(name, collection) {
let database;
function open() {
  return database ??= new Promise((resolve,reject)=>{
    const request=indexedDB.open(name,1);
    request.onupgradeneeded=()=>request.result.createObjectStore(collection,{keyPath:'id'});
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}
async function localDocuments() {
  const db=await open();
  return new Promise((resolve,reject)=>{
    const read=db.transaction(collection).objectStore(collection).getAll();
    read.onsuccess=()=>resolve(read.result);read.onerror=()=>reject(read.error);
  });
}
async function localSave(record, revision) {
  const db=await open();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction(collection,'readwrite'),store=tx.objectStore(collection);
    const read=store.get(record.id);
    let conflict=false;
    read.onsuccess=()=>{
      if((read.result?.revision??0)!==revision){conflict=true;tx.abort();return;}
      store.put({...record,revision:revision+1});
    };
    tx.oncomplete=()=>resolve(revision+1);
    tx.onabort=()=>reject(new Error(conflict?'Another tab saved a newer draft. Export this copy before reloading.':'Local save failed. Export a backup.'));
  });
}
return {localDocuments,localSave,documents:async()=>{const cloud=await readCloud(name);return cloud??localDocuments();},save:async(record,revision)=>{const cloud=await saveCloud(name,record,revision);return cloud??localSave(record,revision);}};
}
