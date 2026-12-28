"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });
export function ChatLauncher() {
 const [open,setOpen]=useState(false);
 return <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
  {open && <ChatPanel onClose={()=>setOpen(false)} />}
  {!open && <button onClick={()=>setOpen(true)} aria-label="Open Wise Work Assistant" className="grid size-14 place-items-center rounded-full bg-brand text-white shadow-lg transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
   <svg aria-hidden="true" width="29" height="29" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M25.5 17.5v3.2a4.8 4.8 0 0 1-4.8 4.8h-7.4l-4.8 3v-3.3a4.8 4.8 0 0 1-3-4.5v-9.4a4.8 4.8 0 0 1 4.8-4.8h5.2" />
    <path d="M22.5 3.5c.45 3.4 2.1 5.05 5.5 5.5-3.4.45-5.05 2.1-5.5 5.5-.45-3.4-2.1-5.05-5.5-5.5 3.4-.45 5.05-2.1 5.5-5.5Z" />
    <path d="M11 15.5h7M11 19.5h10" />
   </svg>
  </button>}
 </div>;
}
