export default function SignIn() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Sign in</h2>
      <p className="text-zinc-600 mb-4">This starter uses NextAuth. Configure providers in .env.local.</p>
      <div className="p-4 border rounded">
        <a href="/api/auth/signin" className="underline text-orange-500">Start sign-in (NextAuth)</a>
      </div>
    </div>
  )
}
