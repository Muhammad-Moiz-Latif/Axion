import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nutrition Planning | AXION",
  description:
    "Data-driven nutrition plans tailored to your goals.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
