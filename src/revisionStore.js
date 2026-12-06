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
return {localDocuments,documents:()=>readCloud(name),save:(record,revision)=>saveCloud(name,record,revision)};
}
