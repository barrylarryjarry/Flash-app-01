export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white px-6">
      <div className="max-w-md w-full text-center space-y-6">
        <h1 className="text-3xl font-bold">
          How Good Are You at Chatting Up Women?
        </h1>

        <p className="text-white/70">
          Answer a few real-world scenarios and get an honest breakdown
          of how you come across — and how to improve.
        </p>

        <button className="w-full bg-white text-black py-3 rounded-xl font-medium">
          Start the Test
        </button>

        <p className="text-xs text-white/40">
          For educational & entertainment purposes only
        </p>
      </div>
    </main>
  )
}
