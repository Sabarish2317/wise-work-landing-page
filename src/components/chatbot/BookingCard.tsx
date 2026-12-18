"use client";
import { useRef, useState, type FormEvent } from "react";
import { validateBooking } from "./booking-validation";

const input="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";
export default function BookingCard({purpose,onClose}:{purpose:string;onClose:()=>void}) {
 const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [phone,setPhone]=useState(""); const [subject,setSubject]=useState(purpose); const [consent,setConsent]=useState(false);
 const [error,setError]=useState(""); const [sending,setSending]=useState(false); const [success,setSuccess]=useState(false); const [firstName,setFirstName]=useState("");
 const busy=useRef(false); const requestId=useRef(""); const trap=useRef<HTMLInputElement>(null);
 async function submit(e:FormEvent) {
  e.preventDefault(); if (busy.current) return;
  const cleanName=name.trim(), cleanEmail=email.trim(), cleanPhone=phone.trim(), cleanSubject=subject.replace(/[\r\n\x00-\x1f]/g," ").trim();
  const validationError=validateBooking(cleanName,cleanEmail,cleanPhone,cleanSubject,consent); if (validationError) return setError(validationError);
  if (trap.current?.value) return setError("We couldn’t confirm your request. Please email info@wisework.in.");
  const key=process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!key) return setError("The form is unavailable. Please email info@wisework.in.");
  if (!requestId.current) requestId.current=crypto.randomUUID();
  busy.current=true; setSending(true); setError("");
  try {
   const res=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},signal:AbortSignal.timeout(15000),body:JSON.stringify({access_key:key,subject:"New Callback Request | Wise Work AI Assistant",from_name:"Wise Work Website Chatbot",name:cleanName,email:cleanEmail,phone:cleanPhone,enquiry_subject:cleanSubject,message:cleanSubject,source:"Website chatbot",consent:"Agreed to be contacted about this request",request_id:requestId.current,botcheck:""})});
   const json=await res.json(); if (!res.ok || json.success!==true) throw new Error("not confirmed");
   setFirstName(cleanName.split(/\s+/)[0]); setName(""); setEmail(""); setPhone(""); setSubject(""); setConsent(false); setSuccess(true);
  } catch { setError("We couldn’t confirm your request. Please check before retrying or email info@wisework.in. Retrying may send a duplicate."); }
  finally { busy.current=false; setSending(false); }
 }
 if(success) return <div className="rounded-xl bg-green-50 p-4 text-sm text-green-900" role="status">Thank you, {firstName}. Your call request has been submitted. Our team will contact you using the details provided.<button className="mt-3 block underline" onClick={onClose}>Continue chatting</button></div>;
 return <form onSubmit={submit} className="space-y-3 rounded-2xl border border-black/10 bg-white p-4 text-sm" data-lenis-prevent>
  <p className="font-medium">Request a call</p><p>Share a few details and our team will get in touch to arrange your call.</p>
  <label className="block space-y-1"><span>Full name</span><input className={input} value={name} onChange={e=>setName(e.target.value)} autoComplete="name" required maxLength={100}/></label>
  <label className="block space-y-1"><span>Email</span><input className={input} type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required maxLength={254}/></label>
  <label className="block space-y-1"><span>Phone number (include country code)</span><input className={input} type="tel" value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel" required maxLength={30}/></label>
  <label className="block space-y-1"><span>Subject</span><input className={input} value={subject} onChange={e=>setSubject(e.target.value)} required maxLength={200}/></label>
  <label className="flex items-start gap-2"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} className="mt-1"/><span>I agree that Wise Work may use these details to contact me about this request. My request will be delivered through Web3Forms.</span></label>
  <div className="hidden" aria-hidden="true"><label>Leave blank<input ref={trap} tabIndex={-1} autoComplete="off" /></label></div>
  {error && <p role="alert" className="text-red-700">{error}</p>}
  <div className="flex gap-3"><button disabled={sending} className="min-h-11 rounded-xl bg-brand px-4 text-white disabled:opacity-50">{sending?"Sending…":"Request a call"}</button><button type="button" onClick={onClose} disabled={sending} className="min-h-11 underline">Cancel</button></div>
 </form>;
}

