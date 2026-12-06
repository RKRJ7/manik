import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const supabase=url&&key?createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
export async function cloudUser(){if(!supabase)return null;const {data,error}=await supabase.auth.getSession();if(error)throw error;return data.session?.user||null;}
export async function authHeaders(){const {data}=await supabase?.auth.getSession()||{data:{}};return data.session?{Authorization:'Bearer '+data.session.access_token}:{};}
export function cloudError(error){return new Error(['PGRST205','PGRST202','42P01','42883'].includes(error.code)?'Cloud database setup is pending. Run the migration in Supabase SQL Editor, then reload.':error.message);}
