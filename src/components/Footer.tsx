import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-2 flex items-center gap-2 font-display text-lg font-semibold text-amber-400">
              <span className="text-xl">🍽</span>
              Ailfreak Mess Services
            </div>
            <p className="text-sm">Quality • Hygiene • Nutrition</p>
            <p className="mt-2 text-sm">Nourishing 100xSchool</p>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-white">Quick Links</h3>
            <ul className="space-y-1 text-sm">
              <li><Link href="/" className="hover:text-amber-400">Home</Link></li>
              <li><Link href="/mess" className="hover:text-amber-400">What We Provide</Link></li>
              <li><Link href="/canteen" className="hover:text-amber-400">Canteen</Link></li>
              <li><Link href="/admin" className="hover:text-amber-400">Owner / Admin Login</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-semibold text-white">Our Promise</h3>
            <ul className="space-y-1 text-sm">
              <li>Balanced macros &amp; vital micros</li>
              <li>Hygiene first</li>
              <li>On-time meals</li>
              <li>High menu variety</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-stone-700 pt-6 text-center text-sm text-stone-500">
          © {new Date().getFullYear()} Ailfreak Mess Services. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
