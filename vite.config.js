import {protectedLabs} from './server/labs.js';
import {defineConfig,loadEnv} from 'vite';
import {setAIPlugin} from './server/set-ai.js';
export default defineConfig(({mode})=>{const env=loadEnv(mode,process.cwd(),'');for(const k of ['OPENAI_API_KEY','OPENAI_MODEL','GEMINI_API_KEY','GEMINI_MODEL','VITE_SUPABASE_URL','VITE_SUPABASE_PUBLISHABLE_KEY'])if(env[k]&&!process.env[k])process.env[k]=env[k];return {plugins:[setAIPlugin(),protectedLabs()]};});
