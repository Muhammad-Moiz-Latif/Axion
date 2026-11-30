import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign up | AXION",
  description:
    "Create your AXION account and start tracking real progress.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
