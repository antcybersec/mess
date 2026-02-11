import Image from "next/image";
import CanteenClient from "./CanteenClient";

export default function CanteenPage() {
  return (
    <div className="bg-warm-pattern">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-stone-900 md:text-4xl">
              Canteen
            </h1>
            <p className="mt-2 text-lg text-stone-600">
              Order snacks, extras, and beverages to your room. Menu is updated by the mess.
            </p>
          </div>
          <div className="relative h-24 w-24 overflow-hidden rounded-2xl shadow-md md:h-28 md:w-28">
            <Image
              src="/images/paneer-curry.png"
              alt=""
              fill
              className="object-cover"
              sizes="112px"
            />
          </div>
        </div>
        <CanteenClient />
      </div>
    </div>
  );
}
