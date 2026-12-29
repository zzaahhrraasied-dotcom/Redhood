'use client';
import {useState} from 'react';
import {browserSupabase} from '@/lib/supabase-browser';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent){
    e.preventDefault();
    setBusy(true);
    setError('');
    const {error}=await browserSupabase().auth.signInWithPassword({email,password});
    if(error)setError(error.message);
    else location.href='/admin';
    setBusy(false);
  }
  return <main className="min-h-screen flex items-center justify-center px-6">
    <form onSubmit={submit} className="w-full max-w-sm border border-zinc-800 bg-[#101010] p-8">
      <div className="eyebrow mb-5">دسترسی خصوصی / ۰۰۱</div>
      <h1 className="display text-5xl mb-8">RED HOOD<br/>مدیریت</h1>
      <label className="text-xs text-zinc-400">ایمیل</label>
      <input className="input mt-2 mb-5" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
      <label className="text-xs text-zinc-400">گذرواژه</label>
      <input className="input mt-2 mb-5" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
      <button disabled={busy} className="btn w-full">{busy?'در حال ورود...':'ورود'}</button>
      {error&&<p className="text-red-400 text-xs mt-4">{error}</p>}
      <p className="text-[10px] text-zinc-600 mt-6">فقط حساب‌های مجاز.</p>
    </form>
  </main>;
}