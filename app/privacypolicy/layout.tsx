import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | AXION",
  description:
    "How AXION collects, uses and protects your data.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
