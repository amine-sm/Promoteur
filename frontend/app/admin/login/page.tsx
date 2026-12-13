"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";

export default function AdminLogin(){
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [loading,setLoading]=useState(false); const router=useRouter();
 async function submit(e:FormEvent){e.preventDefault();setLoading(true);setError("");try{const r=await apiRequest<{token:string;admin:unknown}>("/auth/login",{method:"POST",body:JSON.stringify({email,password})});localStorage.setItem("promotion_admin_token",r.token);router.replace("/admin");}catch(err){setError(err instanceof Error?err.message:"Connexion impossible");}finally{setLoading(false)}}
 return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#171916",padding:24,color:"#fff"}}><form onSubmit={submit} style={{width:"min(440px,100%)",background:"#fff",color:"#171916",padding:40,display:"grid",gap:20,boxShadow:"0 25px 80px #0005"}}><p style={{color:"#a98752",letterSpacing:3,fontSize:11}}>ESPACE ADMINISTRATION</p><h1 style={{fontSize:34,fontWeight:400}}>Connexion</h1><p style={{color:"#777"}}>Connectez-vous pour gérer les résidences et les demandes reçues.</p><label style={{display:"grid",gap:8}}>Adresse e-mail<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} style={field}/></label><label style={{display:"grid",gap:8}}>Mot de passe<input required type="password" value={password} onChange={e=>setPassword(e.target.value)} style={field}/></label>{error&&<p style={{color:"#b42318",fontSize:13}}>{error}</p>}<button disabled={loading} style={button}>{loading?"Connexion…":"Se connecter"}</button><a href="/" style={{color:"#8a7046",fontSize:13}}>← Retour au site</a></form></main>
}
const field={padding:14,border:"1px solid #ddd",outline:"none",fontSize:15} as const; const button={padding:16,background:"#1b201c",color:"white",border:0,cursor:"pointer",letterSpacing:1} as const;
