export type Provider = 'OpenAI'|'Anthropic'|'Google'|'Mistral'|'DeepSeek'|'Groq';
export type Task = 'chat'|'classification'|'summarisation'|'code'|'rag'|'agentic';
export type Quality = 'frontier'|'balanced'|'economy';
export interface Model { id:string; provider:Provider; name:string; tier:Quality; input:number; output:number; cachedInput?:number; batchDiscount?:number; note:string; source:string; }
export const models: Model[] = [
 {id:'gpt-6.3-astra',provider:'OpenAI',name:'GPT-6.3 Astra',tier:'frontier',input:16,output:80,cachedInput:.8,batchDiscount:.5,note:'Frontier general-purpose',source:'https://developers.openai.com/api/docs/pricing'},
 {id:'gpt-6.1-terra',provider:'OpenAI',name:'GPT-6.1 Terra',tier:'balanced',input:2,output:10,cachedInput:.1,batchDiscount:.5,note:'Balanced general-purpose',source:'https://developers.openai.com/api/docs/pricing'},
 {id:'gpt-6-luna',provider:'OpenAI',name:'GPT-6 Luna',tier:'economy',input:.2,output:1,cachedInput:.02,batchDiscount:.5,note:'Smallest listed OpenAI model',source:'https://developers.openai.com/api/docs/pricing'},
  {id:'claude-opus',provider:'Anthropic',name:'Claude Opus (verify current SKU)',tier:'frontier',input:15,output:75,cachedInput:1.5,batchDiscount:.5,note:'Seed estimate — verify official rate before production',source:'https://www.anthropic.com/pricing'},
 {id:'claude-sonnet',provider:'Anthropic',name:'Claude Sonnet (verify current SKU)',tier:'balanced',input:3,output:15,cachedInput:.3,batchDiscount:.5,note:'Seed estimate — verify official rate before production',source:'https://www.anthropic.com/pricing'},
 {id:'claude-haiku',provider:'Anthropic',name:'Claude Haiku (verify current SKU)',tier:'economy',input:.8,output:4,cachedInput:.08,batchDiscount:.5,note:'Seed estimate — verify official rate before production',source:'https://www.anthropic.com/pricing'},
 {id:'gemini-pro',provider:'Google',name:'Gemini Pro (verify current SKU)',tier:'frontier',input:2,output:12,cachedInput:.5,batchDiscount:.5,note:'Seed estimate — verify official rate before production',source:'https://ai.google.dev/gemini-api/docs/pricing'},
 {id:'gemini-flash',provider:'Google',name:'Gemini Flash (verify current SKU)',tier:'balanced',input:.3,output:2.5,cachedInput:.075,batchDiscount:.5,note:'Seed estimate — verify official rate before production',source:'https://ai.google.dev/gemini-api/docs/pricing'},
 {id:'gemini-flash-lite',provider:'Google',name:'Gemini Flash-Lite (verify current SKU)',tier:'economy',input:.1,output:.4,cachedInput:.025,batchDiscount:.5,note:'Seed estimate — verify official rate before production',source:'https://ai.google.dev/gemini-api/docs/pricing'},
 {id:'mistral-large-4',provider:'Mistral',name:'Mistral Large 4',tier:'frontier',input:.7,output:2.1,cachedInput:.07,note:'Official listed rate',source:'https://docs.mistral.ai/inference/pricing'},
 {id:'mistral-small-4',provider:'Mistral',name:'Mistral Small 4',tier:'balanced',input:.15,output:.6,cachedInput:.015,note:'Official listed rate',source:'https://docs.mistral.ai/inference/pricing'},
 {id:'ministral-3b',provider:'Mistral',name:'Ministral 3 3B',tier:'economy',input:.1,output:.1,note:'Official listed rate',source:'https://docs.mistral.ai/inference/pricing'},
 {id:'deepseek-v4-pro',provider:'DeepSeek',name:'DeepSeek V4 Pro',tier:'frontier',input:.66,output:1.98,cachedInput:.022,note:'Off-peak; peak rates differ',source:'https://api-docs.deepseek.com/quick_start/pricing'},
 {id:'deepseek-v4-flash',provider:'DeepSeek',name:'DeepSeek V4.1 Flash',tier:'balanced',input:.15,output:.6,cachedInput:.003,note:'Off-peak; peak rates differ',source:'https://api-docs.deepseek.com/quick_start/pricing'},
 {id:'deepseek-v4-flash-small',provider:'DeepSeek',name:'DeepSeek Flash (economy proxy)',tier:'economy',input:.15,output:.6,cachedInput:.003,note:'Same public SKU; no distinct smaller SKU verified',source:'https://api-docs.deepseek.com/quick_start/pricing'},
  {id:'llama-70b-groq',provider:'Groq',name:'Llama 70B hosted on Groq',tier:'balanced',input:.59,output:.79,batchDiscount:.5,note:'Open-weight flagship on Groq; verify rate card',source:'https://groq.com/pricing'},
 {id:'llama-8b-groq',provider:'Groq',name:'Llama 8B hosted on Groq',tier:'economy',input:.05,output:.08,batchDiscount:.5,note:'Smallest open-weight option on Groq; verify rate card',source:'https://groq.com/pricing'}
];
