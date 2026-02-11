import Image from "next/image";

export default function MessPage() {
  return (
    <div className="bg-warm-pattern">
      {/* Hero with thali image */}
      <section className="relative overflow-hidden bg-linear-to-br from-[#c41e3a]/95 to-[#7a1228] px-4 py-20 md:py-28">
        <div className="absolute inset-0 hero-pattern" />
        <div className="relative mx-auto max-w-5xl text-center">
          <h1 className="font-display text-4xl font-bold text-white md:text-5xl">
            What We Provide
          </h1>
          <p className="mt-4 text-lg text-red-100/90">
            Presented by Ailfreak Mess Services · Quality · Hygiene · Nutrition
          </p>
          <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/20">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/hero-thali.png"
                alt="Complete thali with rice, dal, curries and roti"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-16 md:py-24">
        {/* Nutritional commitment */}
        <section className="mb-16 rounded-2xl border border-stone-200/80 bg-white p-8 shadow-sm md:p-10">
          <p className="font-semibold uppercase tracking-[0.2em] text-[#c41e3a]">
            Our nutritional commitment
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Balanced Macros",
                desc: "Strategic mix of proteins, healthy fats, and complex carbohydrates for sustained student energy.",
              },
              {
                title: "Vital Micros",
                desc: "Rich in essential vitamins and minerals through fresh produce, fruits, and quality dairy.",
              },
              {
                title: "Hygiene First",
                desc: "Strict standards for food safety and cleanliness in every preparation step.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-stone-50/80 p-5">
                <h3 className="font-display text-lg font-semibold text-stone-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Breakfast */}
        <section className="mb-16 rounded-2xl border border-stone-200/80 bg-white p-8 shadow-sm md:p-10">
          <p className="font-semibold uppercase tracking-wide text-[#c41e3a]">Energizing Morning Breakfast</p>
          <p className="mt-1 font-display text-xl font-semibold text-stone-800">The Wholesome Start</p>
          <p className="mt-4 text-stone-600">
            Designed to provide adequate protein and vitamins for a productive morning.
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1.5 text-stone-600">
            <li><strong>Protein:</strong> Fresh Eggs &amp; Milk</li>
            <li><strong>Energy:</strong> Bread with Butter &amp; Jam</li>
            <li><strong>Vitamins:</strong> Ripe Banana served daily</li>
            <li><strong>Rotation:</strong> Poha, Maggi, and Local Specials</li>
          </ul>
        </section>

        {/* Lunch — with paneer image */}
        <section className="mb-16 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm md:flex">
          <div className="relative h-56 shrink-0 md:h-auto md:w-80">
            <Image
              src="/images/paneer-curry.png"
              alt="Premium paneer curry"
              fill
              className="object-cover"
              sizes="320px"
            />
          </div>
          <div className="flex-1 p-8 md:p-10">
            <p className="font-semibold uppercase tracking-wide text-[#c41e3a]">Balanced Power Lunch</p>
            <p className="mt-1 font-display text-xl font-semibold text-stone-800">The Complete Thali</p>
            <p className="mt-4 text-stone-600">
              A satisfying, nutrient-dense meal to fuel the afternoon academic sessions.
            </p>
            <ul className="mt-4 list-inside list-disc space-y-1.5 text-stone-600">
              <li>Fresh Roti with premium butter</li>
              <li>Long-grain Rice &amp; Protein-rich Dal</li>
              <li>Two daily vegetable dishes (rotating)</li>
              <li>Crisp garden salad served fresh</li>
              <li>Special 2-Day Non-Veg / 4-Day Paneer cycle included</li>
            </ul>
          </div>
        </section>

        {/* Dinner */}
        <section className="mb-16 rounded-2xl border border-stone-200/80 bg-white p-8 shadow-sm md:p-10">
          <p className="font-semibold uppercase tracking-wide text-[#c41e3a]">Wholesome Evening Dinner</p>
          <p className="mt-1 font-display text-xl font-semibold text-stone-800">Recovery &amp; Nutrition</p>
          <p className="mt-4 text-stone-600">
            Mirroring the lunch structure for consistency while varying recipes to maintain interest.
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1.5 text-stone-600">
            <li>Diverse vegetable options daily</li>
            <li>High-protein vegetarian support</li>
            <li>Light and easily digestible preparation</li>
            <li>Complete, energizing, and balanced meal to end the day</li>
          </ul>
        </section>

        {/* Protein schedule table */}
        <section className="mb-16 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm">
          <div className="border-b border-stone-200 bg-stone-50/80 px-6 py-4">
            <h2 className="font-display text-lg font-semibold text-stone-900">The Weekly Protein Schedule</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50/50">
                  <th className="px-6 py-3 font-semibold text-stone-900">Meal Type</th>
                  <th className="px-6 py-3 font-semibold text-stone-900">Frequency</th>
                  <th className="px-6 py-3 font-semibold text-stone-900">Student Coverage</th>
                </tr>
              </thead>
              <tbody className="text-stone-600">
                <tr className="border-b border-stone-100">
                  <td className="px-6 py-3">Non-Vegetarian</td>
                  <td className="px-6 py-3">2 Days / Week</td>
                  <td className="px-6 py-3">Non-Veg Students</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-6 py-3">Premium Paneer</td>
                  <td className="px-6 py-3">4 Days / Week</td>
                  <td className="px-6 py-3">All Vegetarian Students</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-6 py-3">Standard Protein</td>
                  <td className="px-6 py-3">2 Days / Week</td>
                  <td className="px-6 py-3">Veg Students (On Non-Veg Days)</td>
                </tr>
                <tr>
                  <td className="px-6 py-3">Daily Dal, Eggs, Milk</td>
                  <td className="px-6 py-3">Daily</td>
                  <td className="px-6 py-3">All Students</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Why choose + Vision */}
        <section className="mb-16 rounded-2xl border border-stone-200/80 bg-white p-8 shadow-sm md:p-10">
          <h2 className="font-display text-lg font-semibold text-[#c41e3a]">Why Choose Ailfreak?</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {[
              "Holistic Nutrition: Micro & Macro focus.",
              "Superior Quality: Freshly prepared daily.",
              "Zero Boredom: High menu variety.",
              "Hygienic Standards: Medical-grade clean.",
              "Protein Heavy: Options for all diets.",
              "Consistency: Guaranteed meal timings.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-stone-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c41e3a]" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-8 md:p-10">
          <h2 className="font-display text-lg font-semibold text-stone-900">Our Vision</h2>
          <p className="mt-4 text-lg italic leading-relaxed text-stone-700">
            &ldquo;To support the academic performance and overall well-being of 100xSchool students by providing meals that are not just filling — but nourishing, balanced, and energizing.&rdquo;
          </p>
          <p className="mt-6 font-display font-semibold text-stone-800">Ailfreak Mess Services</p>
          <p className="text-sm text-stone-600">Quality · Hygiene · Nutrition</p>
        </section>
      </div>
    </div>
  );
}
