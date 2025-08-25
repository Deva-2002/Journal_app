"use client";

// import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter();
  // const session = useSession();

  function Get_Started() {
    // if (!session.data?.user) {
      router.push('/signup');
    // }else {
      // router.push('/dashboard');
    // }
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-violet-100 flex flex-col">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4">
        <h1 className="text-2xl font-bold text-violet-600">FlowJournal ✨</h1>
        <nav className="space-x-6">
          <a href="#features" className="text-gray-600 hover:text-violet-600">Features</a>
          <a href="#pricing" className="text-gray-600 hover:text-violet-600">Pricing</a>
          <a href="#about" className="text-gray-600 hover:text-violet-600">About</a>
        </nav>
        <button onClick={() => {
          Get_Started()
        }} className="px-4 py-2 rounded-xl bg-violet-600 text-white shadow-md hover:bg-violet-700">
          Get Started
        </button>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center text-center mt-20 px-6">
        <h2 className="text-5xl font-extrabold text-gray-800 leading-tight max-w-3xl">
          Journal Your Thoughts,
          <span className="text-violet-600"> Find Your Clarity</span>
        </h2>
        <p className="mt-6 text-lg text-gray-600 max-w-xl">
          FlowJournal helps you capture daily reflections and automatically generates AI-powered summaries and insights.
          Turn your thoughts into growth ✨
        </p>
        <div className="mt-8 flex gap-4">
          <button onClick={()=>Get_Started()} className="px-6 py-3 rounded-xl bg-violet-600 text-white text-lg shadow-lg hover:bg-violet-700">
            Start Journaling
          </button>
          <button className="px-6 py-3 rounded-xl border border-violet-600 text-violet-600 text-lg hover:bg-violet-50">
            Learn More
          </button>
        </div>
      </main>

      {/* Features */}
      <section id="features" className="mt-32 grid md:grid-cols-3 gap-10 px-10">
        <div className="p-6 rounded-2xl bg-white shadow-lg">
          <h3 className="text-xl font-bold text-violet-600">✨ Daily Journal</h3>
          <p className="mt-2 text-gray-600">Write your thoughts in a calming, distraction-free space.</p>
        </div>
        <div className="p-6 rounded-2xl bg-white shadow-lg">
          <h3 className="text-xl font-bold text-violet-600">🤖 AI Summaries</h3>
          <p className="mt-2 text-gray-600">Get key insights and summaries from your journal entries.</p>
        </div>
        <div className="p-6 rounded-2xl bg-white shadow-lg">
          <h3 className="text-xl font-bold text-violet-600">📊 Mood Tracking</h3>
          <p className="mt-2 text-gray-600">Track patterns in your emotions and personal growth.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center text-gray-500">
        © {new Date().getFullYear()} FlowJournal. Built with ❤️ for self-growth.
      </footer>
    </div>
  );
}
