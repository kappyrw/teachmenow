"use server"

import { cookies } from "next/headers"
import { mockUsers } from "../mock-data"
import type { User } from "../types"

// Mock authentication - in production, use proper auth
export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies()
  const userId = cookieStore.get("userId")?.value

  if (!userId) return null

  return mockUsers.find((u) => u.id === userId) || null
}

export async function login(email: string, password: string): Promise<User | null> {
  // Mock login - in production, verify credentials properly
  const user = mockUsers.find((u) => u.email === email)

  if (user) {
    const cookieStore = await cookies()
    cookieStore.set("userId", user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    })
    return user
  }

  return null
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete("userId")
}

export async function requireAuth(allowedRoles?: string[]) {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error("Unauthorized")
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    throw new Error("Forbidden")
  }

  return user
}
