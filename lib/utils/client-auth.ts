"use client"

import type { User } from "../types"

const USERS_KEY = "edubook_users"
const CURRENT_USER_KEY = "edubook_current_user"

// Get all users from localStorage
export function getAllUsers(): User[] {
  if (typeof window === "undefined") return []
  const users = localStorage.getItem(USERS_KEY)
  return users ? JSON.parse(users) : []
}

// Save users to localStorage
function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

// Get current user
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const user = localStorage.getItem(CURRENT_USER_KEY)
  return user ? JSON.parse(user) : null
}

// Sign up new user
export function signUp(
  email: string,
  password: string,
  name: string,
  role: "student" | "tutor",
): { success: boolean; error?: string; user?: User } {
  const users = getAllUsers()

  // Check if user already exists
  if (users.find((u) => u.email === email)) {
    return { success: false, error: "Email already registered" }
  }

  // Create new user
  const newUser: User = {
    id: `user_${Date.now()}`,
    email,
    name,
    role,
    avatar: role === "student" ? "/student-avatar.png" : "/female-teacher.png",
    createdAt: new Date(),
    ...(role === "tutor" && {
      bio: "",
      expertise: [],
      hourlyRate: 0,
      rating: 0,
      totalReviews: 0,
      verified: false,
    }),
    ...(role === "student" && {
      grade: "",
    }),
  }

  users.push(newUser)
  saveUsers(users)

  // Store password separately (in production, use proper hashing)
  localStorage.setItem(`pwd_${email}`, password)

  return { success: true, user: newUser }
}

// Sign in user
export function signIn(email: string, password: string): { success: boolean; error?: string; user?: User } {
  const users = getAllUsers()
  const user = users.find((u) => u.email === email)

  if (!user) {
    return { success: false, error: "Invalid email or password" }
  }

  // Check password
  const storedPassword = localStorage.getItem(`pwd_${email}`)
  if (storedPassword !== password) {
    return { success: false, error: "Invalid email or password" }
  }

  // Set current user
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))

  return { success: true, user }
}

// Sign out user
export function signOut() {
  localStorage.removeItem(CURRENT_USER_KEY)
}
