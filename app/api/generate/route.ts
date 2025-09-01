import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { prompt, negative, n = 4, size = '1024x1024', type = 'image' } = body

    // NOTE: This example does not enforce auth. In production you MUST check session and user.
    // For demo, we use a single "demo" user row. Create user in DB for production.
    const user = await prisma.user.findFirst()
    if (!user) {
      return NextResponse.json({ error: 'No user in DB. Run prisma migrate and create a user.' }, { status: 500 })
    }

    // Moderation: call OpenAI moderation endpoint
    if (process.env.OPENAI_API_KEY) {
      const mod = await fetch('https://api.openai.com/v1/moderations', {
        method: 'POST',
        headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` },
        body: JSON.stringify({ input: prompt })
      })
      const modJson = await mod.json().catch(()=>null)
      if (modJson?.results?.[0]?.flagged) {
        return NextResponse.json({ error: 'Prompt blocked by moderation' }, { status: 400 })
      }
    }

    // cost calculation
    const cost = type === 'image' ? Math.max(1, Number(n) || 1) : 50
    if ((user.credits ?? 0) < cost) {
      return NextResponse.json({ error: 'Not enough credits' }, { status: 402 })
    }

    // deduct credits and create generation record
    await prisma.user.update({ where: { id: user.id }, data: { credits: { decrement: cost } } })
    const gen = await prisma.generation.create({
      data: { userId: user.id, prompt, type, cost }
    })

    // Call OpenAI Images for images
    if (type === 'image') {
      const finalPrompt = negative ? `${prompt}\n\nNegative: ${negative}` : prompt
      const res = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` },
        body: JSON.stringify({ model:'gpt-image-1', prompt: finalPrompt, n: Math.min(Number(n)||1,8), size, response_format:'url' })
      })
      if (!res.ok) {
        const t = await res.text()
        return NextResponse.json({ error: 'OpenAI image error: ' + t }, { status: 500 })
      }
      const j = await res.json()
      const urls = (j.data || []).map((d:any)=>d.url)
      await prisma.generation.update({ where: { id: gen.id }, data: { resultUrl: urls[0] || null } })
      const updatedUser = await prisma.user.findUnique({ where: { id: user.id } })
      return NextResponse.json({ items: urls, credits: updatedUser?.credits ?? 0 })
    }

    // Call Runway (video) - this is a stub; replace with actual provider call & key
    if (type === 'video') {
      // For demo, we return a placeholder sample video URL or instruct use of RUNWAY_API_KEY
      const sample = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
      await prisma.generation.update({ where: { id: gen.id }, data: { resultUrl: sample } })
      const updatedUser = await prisma.user.findUnique({ where: { id: user.id } })
      return NextResponse.json({ items: [sample], credits: updatedUser?.credits ?? 0 })
    }

    return NextResponse.json({ error: 'Unsupported type' }, { status: 400 })
  } catch (e:any) {
    return NextResponse.json({ error: e?.message || 'Unexpected error' }, { status: 500 })
  }
}
