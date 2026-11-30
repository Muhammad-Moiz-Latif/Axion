import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact | AXION",
  description:
    "Get in touch with the AXION performance team.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
