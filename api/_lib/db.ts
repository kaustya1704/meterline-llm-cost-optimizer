declare const process:{env:Record<string,string|undefined>};

const url=()=>process.env.SUPABASE_URL;
const key=()=>process.env.SUPABASE_SERVICE_KEY;
const headers=()=>({apikey:key()??'',Authorization:`Bearer ${key()??''}`,'Content-Type':'application/json'});

export async function insert(table:string,row:Record<string,unknown>):Promise<void>{
 const r=await fetch(`${url()}/rest/v1/${table}`,{method:'POST',headers:{...headers(),Prefer:'return=minimal'},body:JSON.stringify(row)});
 if(!r.ok)throw new Error(`supabase ${table} HTTP ${r.status}: ${(await r.text()).slice(0,200)}`);
}

export type ReportRow={id:string;workloads:unknown;current_monthly:number;optimized_monthly:number;annual_savings:number};

export async function getReport(id:string):Promise<ReportRow|null>{
 if(!/^[a-z0-9]{8,20}$/.test(id))return null;
 const r=await fetch(`${url()}/rest/v1/reports?id=eq.${id}&select=id,workloads,current_monthly,optimized_monthly,annual_savings`,{headers:headers()});
 if(!r.ok)throw new Error(`supabase get HTTP ${r.status}`);
 const rows=await r.json() as ReportRow[];
 return rows[0]??null;
}