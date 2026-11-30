import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services | AXION",
  description:
    "Personalized workouts, nutrition planning, one-on-one coaching and fitness challenges.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
