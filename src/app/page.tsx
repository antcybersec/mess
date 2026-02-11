import Link from "next/link";
import Image from "next/image";
import HeroFoodSlider from "@/components/HeroFoodSlider";

export default function HomePage() {
  return (
    <div className="bg-warm-pattern">
      {/* Hero: split layout with rotating food images */}
      <section className="relative min-h-[85vh] overflow-hidden bg-linear-to-br from-[#c41e3a] via-[#a01830] to-[#7a1228]">
        <div className="absolute inset-0 hero-pattern opacity-80" />
        <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center px-4 py-16 md:flex-row md:gap-12 md:px-8 md:py-24 lg:gap-20">
          <div className="flex flex-1 flex-col justify-center text-white md:max-w-xl lg:max-w-2xl">
            <p className="mb-3 font-medium tracking-[0.2em] text-amber-300/95">
              NOURISHING 100XSCHOOL
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight md:text-5xl lg:text-6xl">
              High-Quality, Hygienic & Balanced Meals
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-red-100/90">
              Energizing breakfast, power lunch, and wholesome dinner — all under one roof. Order canteen items straight to your room.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/mess"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-semibold text-stone-900 shadow-lg shadow-black/20 transition hover:bg-amber-300 hover:shadow-xl"
              >
                What We Provide
              </Link>
              <Link
                href="/canteen"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-6 py-3.5 font-semibold backdrop-blur transition hover:bg-white/20"
              >
                Canteen Menu
              </Link>
            </div>
          </div>
          <div className="relative mt-12 flex flex-1 justify-center md:mt-0 md:justify-end">
            <HeroFoodSlider />
          </div>
        </div>
      </section>

      {/* How it works — with food image */}
      <section className="relative px-4 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
            <div className="relative h-[320px] overflow-hidden rounded-3xl md:h-[400px] lg:h-auto lg:min-h-[420px]">
              <Image
                src="/images/paneer-curry.png"
                alt="Premium paneer curry"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-stone-900/60 to-transparent" />
            </div>
            <div>
              <p className="font-semibold uppercase tracking-[0.2em] text-[#c41e3a]">
                How it works
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-stone-900 md:text-4xl">
                What we serve
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
                Quality and hygiene are our priority. We guarantee balanced, Halal-conscious meals and strict safety standards so you can focus on your day.
              </p>
              <div className="mt-10 space-y-8">
                {[
                  {
                    title: "Easy to order",
                    desc: "Browse mess plans and canteen items. Order from your room in a few steps.",
                    icon: (
                      <svg className="h-7 w-7 text-[#c41e3a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 002.25-2.25v-15a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 4.5v15a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                    ),
                  },
                  {
                    title: "On-time & reliable",
                    desc: "Scheduled meal timings and delivery that fits your schedule.",
                    icon: (
                      <svg className="h-7 w-7 text-[#c41e3a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                  },
                  {
                    title: "Best quality",
                    desc: "Fresh ingredients, hygienic prep, and variety so you never get bored.",
                    icon: (
                      <svg className="h-7 w-7 text-[#c41e3a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/80 text-[#c41e3a]">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-stone-900">{item.title}</h3>
                      <p className="mt-1 text-stone-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us — feature grid */}
      <section className="border-t border-stone-200/80 bg-white/60 px-4 py-24 md:py-32">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-semibold uppercase tracking-[0.2em] text-[#c41e3a]">
            Why choose us
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-stone-900 md:text-4xl">
            The best food for you at affordable prices
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-stone-600">
            Holistic nutrition, superior quality, zero boredom with high menu variety, and medical-grade cleanliness. Protein options for all diets with guaranteed meal timings.
          </p>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Holistic nutrition", sub: "Micro & macro focus" },
              { title: "Superior quality", sub: "Freshly prepared daily" },
              { title: "Zero boredom", sub: "High menu variety" },
              { title: "Hygienic standards", sub: "Medical-grade clean" },
              { title: "Protein heavy", sub: "Options for all diets" },
              { title: "Consistency", sub: "Guaranteed meal timings" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="font-display text-xl font-semibold text-stone-900">{item.title}</h3>
                <p className="mt-1 text-stone-600">{item.sub}</p>
              </div>
            ))}
          </div>
          <Link
            href="/mess"
            className="mt-12 inline-block rounded-xl bg-[#c41e3a] px-8 py-3.5 font-semibold text-white shadow-lg shadow-red-900/20 transition hover:bg-[#9b1529]"
          >
            See full mess offerings
          </Link>
        </div>
      </section>
    </div>
  );
}
