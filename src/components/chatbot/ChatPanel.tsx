"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import { PRODUCTS } from "@/content/site";
import BookingCard from "./BookingCard";
type Message={role:"user"|"assistant";content:string};
const greeting="Hi! I’m Wise Work’s AI assistant. How can I help you today?";
export default function ChatPanel({onClose}:{onClose:()=>void}) {
 const [messages,setMessages]=useState<Message[]>([{role:"assistant",content:greeting}]); const [draft,setDraft]=useState(""); const [busy,setBusy]=useState(false); const [error,setError]=useState(""); const [booking,setBooking]=useState<string|null>(null);
 const controller=useRef<AbortController|null>(null); const scroll=useRef<HTMLDivElement>(null); const input=useRef<HTMLTextAreaElement>(null); const nearBottom=useRef(true); const last=useRef("");
 useEffect(()=>{input.current?.focus(); return ()=>controller.current?.abort();},[]);
 useEffect(()=>{
  const root=document.documentElement;
  const previousOverflow=root.style.overflow;
  root.style.overflow="hidden";
  window.dispatchEvent(new CustomEvent("wise-work:chat-scroll-lock",{detail:true}));
  return ()=>{
   root.style.overflow=previousOverflow;
   window.dispatchEvent(new CustomEvent("wise-work:chat-scroll-lock",{detail:false}));
  };
 },[]);
 useEffect(()=>{if(nearBottom.current && scroll.current) scroll.current.scrollTop=scroll.current.scrollHeight;},[messages,booking,error]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){controller.current?.abort();onClose();}};document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key);},[onClose]);
 function reset(){controller.current?.abort();controller.current=null;setBusy(false);setMessages([{role:"assistant",content:greeting}]);setBooking(null);setError("");setDraft("");}
 function exploreProducts(){
  const productList=PRODUCTS.map(product=>`- [${product.name}](/products/${product.slug})`).join("\n");
  setError("");
  setMessages(prev=>[...prev,{role:"user",content:"Explore products"},{role:"assistant",content:`Wise Work has four flagship products:\n\n${productList}\n\nWhich one would you like to know more about?`}]);
 }
 async function send(text:string, retry=false) {
  const value=text.trim(); if(!value || busy) return; const history=messages.filter(m=>m.content!==greeting && m.content).slice(-10);
  last.current=value; setError("");setDraft("");setMessages(prev=>[...prev,...(retry?[]:[{role:"user" as const,content:value}]),{role:"assistant",content:""}]);setBusy(true);
  const abort=new AbortController();controller.current=abort;let completed=false;
  try {
   const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},signal:abort.signal,body:JSON.stringify({message:value,history:retry?history.slice(0,-1):history})});
   if(!res.ok || !res.body) throw new Error("unavailable");
   const reader=res.body.getReader(), decoder=new TextDecoder();let buffer="";
   const handle=(line:string)=>{if(!line.trim())return; const event=JSON.parse(line); if(event.type==="delta" && typeof event.text==="string") setMessages(prev=>prev.map((m,i)=>i===prev.length-1?{...m,content:m.content+event.text}:m)); else if(event.type==="action" && event.name==="open_booking_form" && typeof event.purpose==="string") setBooking(event.purpose); else if(event.type==="error") throw new Error("stream"); else if(event.type==="done") completed=true;};
   while(true){const {done,value:chunk}=await reader.read(); if(done)break;buffer+=decoder.decode(chunk,{stream:true});const lines=buffer.split("\n");buffer=lines.pop() || "";lines.forEach(handle);} buffer+=decoder.decode(); if(buffer.trim())handle(buffer); if(!completed)throw new Error("incomplete");
  } catch {if(!abort.signal.aborted)setError("We couldn’t complete the response. Please retry or request a call."); else setError("Response stopped.");}
  finally {if(controller.current===abort){controller.current=null;setBusy(false);}}
 }
 function submit(e:FormEvent){e.preventDefault();void send(draft);}
 return <section role="dialog" aria-label="Wise Work Assistant" data-lenis-prevent className="mb-3 flex h-[min(680px,calc(100dvh-5rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl">
  <header className="flex items-center justify-between bg-brand px-4 py-3 text-white"><div><p className="font-medium">Wise Work Assistant</p><p className="text-xs text-white/90">AI assistant</p></div><div className="flex gap-2"><button onClick={reset} className="min-h-11 rounded-lg px-2 text-sm hover:bg-white/15">New chat</button><button onClick={()=>{controller.current?.abort();onClose();}} className="min-h-11 min-w-11 rounded-lg text-2xl hover:bg-white/15" aria-label="Close chat">×</button></div></header>
  <div ref={scroll} data-lenis-prevent onScroll={e=>{const el=e.currentTarget;nearBottom.current=el.scrollHeight-el.scrollTop-el.clientHeight<100;}} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-slate-50 p-4" aria-live="polite">
   {messages.map((m,i)=>m.content && <div key={i} dir="auto" className={`max-w-[90%] break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role==="user"?"ml-auto whitespace-pre-wrap bg-brand text-white":"bg-white text-ink shadow-sm"}`}>{m.role === "user" ? m.content : <div className="space-y-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_a]:text-brand [&_a]:underline [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-slate-100 [&_pre]:p-2"><ReactMarkdown skipHtml allowedElements={["p","strong","em","del","ul","ol","li","a","code","pre","blockquote","h1","h2","h3","h4","br","hr"]} components={{a:({href,children})=><a href={href} target="_blank" rel="noopener noreferrer">{children}</a>}}>{m.content}</ReactMarkdown></div>}</div>)}
   {busy && <p className="text-sm text-ink/60" role="status">Assistant is responding…</p>}
   {error && <div role="alert" className="text-sm text-red-700">{error} <button className="underline" onClick={()=>void send(last.current,true)}>Retry</button></div>}
   {booking!==null && <BookingCard purpose={booking} onClose={()=>setBooking(null)}/>}
   {messages.length===1 && !booking && <div className="flex flex-wrap gap-2"><button className="min-h-11 rounded-full border border-brand/30 bg-white px-3 text-sm text-brand" onClick={exploreProducts}>Explore products</button>{["Our services","Which solution fits my business?"].map(s=><button key={s} className="min-h-11 rounded-full border border-brand/30 bg-white px-3 text-sm text-brand" onClick={()=>void send(s)}>{s}</button>)}<button className="min-h-11 rounded-full border border-brand/30 bg-white px-3 text-sm text-brand" onClick={()=>setBooking("")}>Book a call</button></div>}
  </div>
  <form onSubmit={submit} className="border-t border-black/10 bg-white p-3"><div className="flex items-end gap-2"><textarea ref={input} value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();void send(draft);}}} maxLength={2000} rows={2} aria-label="Your message" placeholder="Ask a question…" className="max-h-28 min-h-11 flex-1 resize-y rounded-xl border border-black/15 px-3 py-2 text-base outline-none focus:border-brand"/>{busy?<button type="button" onClick={()=>controller.current?.abort()} className="min-h-11 rounded-xl border border-brand px-3 text-brand">Stop</button>:<button disabled={!draft.trim()} className="min-h-11 rounded-xl bg-brand px-4 text-white disabled:opacity-50">Send</button>}</div><button type="button" onClick={()=>setBooking("")} className="mt-2 min-h-11 text-sm text-brand underline">Request a call</button></form>
 </section>;
}
