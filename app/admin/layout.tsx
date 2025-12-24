import type React from "react"
import type { Metadata } from "next"
import AdminSidebar from "@/components/admin-sidebar"

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "WorkConnect Admin Dashboard - Manage your team, users, and analytics",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminSidebar>{children}</AdminSidebar>
}
