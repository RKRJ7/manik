import {createContext,useContext} from 'react';
export const Identity=createContext(null);
export function displayName(user){
  return user?.user_metadata?.display_name?.trim() || user?.email?.split('@')[0] || '';
}
export function initials(name){return name.trim().split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase();}
export function useIdentity(){
  const user=useContext(Identity);
  return {user,name:displayName(user),loading:false};
}
