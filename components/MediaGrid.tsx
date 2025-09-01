'use client'
import Image from 'next/image'
import { useState } from 'react'

export default function MediaGrid({ items }: { items: { url: string, type: string }[] }) {
  const [downloading, setDownloading] = useState<string | null>(null)
  if (!items?.length) return null

  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((it, i) => (
        <div key={i} className="relative border rounded-lg overflow-hidden bg-white">
          {it.type === 'image' ? (
            <Image src={it.url} alt={`Result ${i+1}`} width={1024} height={1024} className="w-full h-auto" />
          ) : (
            <video src={it.url} controls className="w-full h-auto bg-black" />
          )}
          <div className="p-2 border-t flex items-center justify-between">
            <span className="text-xs text-zinc-600">#{i+1}</span>
            <a className="text-xs underline" href={it.url} download={`result-${i+1}`}>Download</a>
          </div>
        </div>
      ))}
    </div>
  )
}
