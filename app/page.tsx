export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      <section className="h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-5xl font-bold mb-4">
          GENYON is not a supplement.<br/>It’s an organic algorithm.
        </h1>
        <p className="text-lg mb-8">
          Developed with science. Powered by AI. Trusted by nature.
        </p>
        <div className="flex gap-4">
          <a href="#preorder" className="bg-white text-black px-6 py-3 rounded-lg font-semibold">Pre-order Now</a>
          <a href="#b2b" className="border border-white px-6 py-3 rounded-lg">B2B Partner – NDA</a>
        </div>
      </section>

      <section id="products" className="py-20 text-center">
        <h2 className="text-4xl font-bold mb-10">Day & Night System</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <img src="/bottles.jpg" alt="SlimPro" className="mx-auto mb-4 h-64"/>
            <h3 className="text-2xl font-semibold mb-2">SlimPro (Day)</h3>
            <ul className="space-y-2">
              <li>Activates natural GLP-1</li>
              <li>Accelerates fat burning</li>
              <li>Controls appetite</li>
              <li>Boosts metabolic intelligence</li>
            </ul>
          </div>
          <div>
            <img src="/bottles.jpg" alt="ResetPro" className="mx-auto mb-4 h-64"/>
            <h3 className="text-2xl font-semibold mb-2">ResetPro (Night)</h3>
            <ul className="space-y-2">
              <li>Repairs microbiota</li>
              <li>Reduces inflammation</li>
              <li>Resets cravings</li>
              <li>Optimises sleep & recovery</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="manifesto" className="py-20 text-center bg-neutral-900">
        <h2 className="text-3xl italic mb-6">Not correction. Prediction.</h2>
        <h2 className="text-3xl italic mb-6">Not repair. Prevention.</h2>
        <h2 className="text-3xl italic">Medicine before Medicine.</h2>
      </section>

      <section id="preorder" className="py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Pre-order GENYON</h2>
        <form action="https://formspree.io/f/xjkbjqad" method="POST" className="max-w-md mx-auto space-y-4">
          <input type="email" name="email" placeholder="Your email" required className="w-full p-3 rounded text-black"/>
          <button type="submit" className="w-full bg-white text-black py-3 rounded-lg font-semibold">Join the List</button>
        </form>
      </section>

      <section id="b2b" className="py-20 text-center bg-neutral-900">
        <h2 className="text-4xl font-bold mb-6">B2B Partnerships</h2>
        <p className="mb-8">Access restricted — NDA required.</p>
        <form action="https://formspree.io/f/mqakgjzd" method="POST" className="max-w-md mx-auto space-y-4">
          <input type="email" name="email" placeholder="Business email" required className="w-full p-3 rounded text-black"/>
          <button type="submit" className="w-full bg-white text-black py-3 rounded-lg font-semibold">Request Dossier</button>
        </form>
      </section>

      <footer className="py-10 text-center text-sm bg-black border-t border-neutral-800">
        <p>© 2025 GENYON GROUP — Organic Algorithm™</p>
        <p>GMP • ISO • 100% Natural • Vegetable Capsules</p>
      </footer>
    </main>
  )
}
