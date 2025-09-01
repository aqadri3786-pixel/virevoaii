'use client'
import { useState } from 'react'
import { clsx } from 'clsx'

type Props = {
  onSubmit: (data: any) => Promise<void>
  loading?: boolean
  credits?: number
  cost?: number
}

export default function PromptForm({ onSubmit, loading, credits = 0, cost = 1 }: Props) {
  const [prompt, setPrompt] = useState('')
  const [negative, setNegative] = useState('')
  const [n, setN] = useState(4)
  const [size, setSize] = useState('1024x1024')

  return (
    <form
      className="bg-white border rounded-lg p-4 shadow-sm space-y-3"
      onSubmit={async (e) => {
        e.preventDefault()
        if (credits < cost) {
          alert('Not enough credits. Please buy more.')
          return
        }
        await onSubmit({ prompt, negative, n, size })
      }}
    >
      <label className="block">
        <span className="text-sm font-medium">Prompt</span>
        <textarea
          className="mt-1 w-full rounded border px-3 py-2"
          rows={3}
          placeholder="a futuristic cityscape at sunset, cinematic, high detail"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          required
        />
      </label>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <label className="block">
          <span className="text-sm font-medium">Negative prompt (optional)</span>
          <input
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="blurry, low quality, watermark"
            value={negative}
            onChange={(e) => setNegative(e.target.value)}
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Images</span>
          <input
            type="number"
            className="mt-1 w-full rounded border px-3 py-2"
            min={1}
            max={8}
            value={n}
            onChange={(e) => setN(parseInt(e.target.value || '1', 10))}
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Size</span>
          <select
            className="mt-1 w-full rounded border px-3 py-2"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option value="512x512">512 x 512</option>
            <option value="1024x1024">1024 x 1024</option>
            <option value="1024x1792">1024 x 1792 (portrait)</option>
            <option value="1792x1024">1792 x 1024 (landscape)</option>
          </select>
        </label>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-zinc-600">Cost: {cost} credits · Your credits: {credits}</div>
        <button
          type="submit"
          className={clsx(
            'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium border shadow-sm',
            loading ? 'opacity-50 pointer-events-none' : 'bg-orange-500 text-white hover:bg-orange-600'
          )}
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>
    </form>
  )
}
