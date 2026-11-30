import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "One-on-One Coaching | AXION",
  description:
    "Direct coaching with accountability and adaptive programming.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
