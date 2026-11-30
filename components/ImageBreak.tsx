import Image from "next/image"
import { Arimo } from "next/font/google"
import bg from "../assets/giu-vicente-bDFAzZLaszA-unsplash.jpg"

const arimo = Arimo({
  variable: "--font-arimo",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
})

/** Full-bleed pause between the services and the detail sections. */
export default function ImageBreak() {
  return (
    <section
      aria-label="Every rep on the record"
      className={`relative flex min-h-[70svh] w-full items-end overflow-hidden bg-black text-white ${arimo.className}`}
    >
      <Image
        src={bg}
        alt="Sculpted torso lit from one side against darkness"
        fill
        sizes="100vw"
        quality={70}
        className="object-cover object-[62%_center]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.85)_0%,rgba(0,0,0,.35)_45%,rgba(0,0,0,0)_75%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.55)_0%,transparent_35%,rgba(0,0,0,.7)_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pb-14 md:px-10 md:pb-20">
        <p className="max-w-[14ch] text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.9] tracking-[-0.05em]">
          Every rep,
          <span className="block text-zinc-300/80">on the record.</span>
        </p>
      </div>
    </section>
  )
}
