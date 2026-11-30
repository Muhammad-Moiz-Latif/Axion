import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Fitness Challenges | AXION",
  description:
    "Structured fitness challenges built to push measurable performance.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
