'use client'
import { useState, useEffect } from 'react'
import PromptForm from '@/components/PromptForm'
import MediaGrid from '@/components/MediaGrid'

export default function HomePage() {
  const [tab, setTab] = useState<'image'|'video'>('image')
  const [items, setItems] = useState<{url:string,type:string}[]>([])
  const [loading, setLoading] = useState(false)
  const [credits, setCredits] = useState<number>(10)

  useEffect(()=> {
    // load session or credits from server if needed
    // placeholder: keep default credits from .env or session
  },[])

  const handleSubmit = async (data: any) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/generate`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ ...data, type: tab })
      })
      if (!res.ok) {
        const j = await res.json().catch(()=>({error:'failed'}))
        throw new Error(j?.error || 'Generation failed')
      }
      const json = await res.json()
      setItems(json.items.map((u:any)=>({url:u, type: tab})))
      // update credits display if returned
      if (json.credits !== undefined) setCredits(json.credits)
    } catch (e:any) {
      alert(e.message || 'Generation error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Text → {tab === 'image' ? 'Images' : 'Videos'}</h2>
          <p className="text-sm text-zinc-600">Create AI media. Free credits shown on the right.</p>
        </div>
        <div className="text-sm text-zinc-700">
          Credits: <span className="font-semibold">{credits}</span> · <a href="/billing" className="underline text-orange-500">Buy more</a>
        </div>
      </div>

      <div className="mb-4">
        <button onClick={()=>setTab('image')} className={tab==='image' ? 'px-3 py-1 rounded bg-orange-500 text-white mr-2' : 'px-3 py-1 rounded border mr-2'}>Images</button>
        <button onClick={()=>setTab('video')} className={tab==='video' ? 'px-3 py-1 rounded bg-orange-500 text-white' : 'px-3 py-1 rounded border'}>Videos</button>
      </div>

      <PromptForm onSubmit={handleSubmit} loading={loading} credits={credits} cost={tab==='image'?1:50} />
      <MediaGrid items={items} />
    </main>
  )
}
