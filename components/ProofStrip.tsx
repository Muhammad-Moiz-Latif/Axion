import { Arimo } from "next/font/google"

const arimo = Arimo({
  variable: "--font-arimo",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
})

const figures = [
  { value: "4", label: "Training disciplines", note: "Strength, conditioning, mobility, recovery" },
  { value: "1:1", label: "Coach access", note: "A named coach reviewing your numbers" },
  { value: "7", label: "Metrics tracked", note: "Load, volume, heart rate, sleep and more" },
  { value: "24/7", label: "Progress on record", note: "Every session logged, nothing guessed" },
]

export default function ProofStrip() {
  return (
    <section
      id="proof"
      aria-label="Platform at a glance"
      className={`relative w-full bg-black px-6 py-20 text-white md:px-10 md:py-28 ${arimo.className}`}
    >
      <div className="mx-auto max-w-[1500px]">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4 lg:gap-x-10">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col border-t border-red-600/70 pt-6">
              <dt className="order-2 mt-4 text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
                {f.label}
              </dt>
              <dd className="order-1 text-[clamp(3.25rem,7vw,6rem)] font-medium leading-[0.9] tracking-[-0.05em] text-white">
                {f.value}
              </dd>
              <p className="order-3 mt-3 max-w-[26ch] text-sm leading-6 text-zinc-400">
                {f.note}
              </p>
            </div>
          ))}
        </dl>

        <p className="mt-14 text-[11px] uppercase tracking-[0.2em] text-zinc-500">
          Sample figures for this demo
        </p>
      </div>
    </section>
  )
}
