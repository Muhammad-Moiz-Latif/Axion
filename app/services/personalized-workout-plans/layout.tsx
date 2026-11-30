import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Personalized Workout Plans | AXION",
  description:
    "Workout plans that adapt to your goals, performance and progress.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
