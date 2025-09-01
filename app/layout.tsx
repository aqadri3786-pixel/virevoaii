import './globals.css'
import type { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Crayon Pro',
  description: 'Image + Video AI generator (demo)',
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-white to-zinc-50 text-zinc-900">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <header className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-orange-500" />
              <h1 className="text-xl font-semibold">Crayon Pro</h1>
            </div>
            <div>
              <a className="text-sm underline mr-4" href="/billing">Billing</a>
              <a className="text-sm underline" href="/auth/signin">Sign in</a>
            </div>
          </header>

          {/* AdSense placeholder */}
          <div className="mb-6">
            <div id="ad-banner" className="bg-zinc-100 p-4 rounded text-center text-xs text-zinc-600">
              Advertisement placeholder — replace with AdSense script after approval.
            </div>
          </div>

          {children}

          <footer className="mt-12 text-xs text-zinc-500">
            <p>Built for fast MVP launches. You must provide API keys in .env.local.</p>
          </footer>
        </div>
      </body>
    </html>
  )
}
