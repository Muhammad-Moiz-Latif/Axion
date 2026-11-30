import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "FAQ | AXION",
  description:
    "Answers to common questions about AXION training, nutrition and coaching.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
