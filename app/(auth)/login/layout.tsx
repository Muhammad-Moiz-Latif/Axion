import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Log in | AXION",
  description:
    "Sign in to your AXION account.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
