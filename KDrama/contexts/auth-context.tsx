"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export interface User {
  id: string
  email: string
  name: string
  avatar: string | null
  birthday: string | null
  gender: string | null
  likedDramas: number[]
}

interface StoredUser extends User {
  password: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User>) => void
  toggleLikeDrama: (dramaId: number) => void
  isLiked: (dramaId: number) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function safeParseJSON<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return `user-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function normalizeUser(raw: Partial<User> | null | undefined): User | null {
  if (!raw || typeof raw.id !== "string" || typeof raw.email !== "string" || typeof raw.name !== "string") {
    return null
  }
  return {
    id: raw.id,
    email: raw.email,
    name: raw.name,
    avatar: typeof raw.avatar === "string" ? raw.avatar : null,
    birthday: typeof raw.birthday === "string" ? raw.birthday : null,
    gender: typeof raw.gender === "string" ? raw.gender : null,
    likedDramas: Array.isArray(raw.likedDramas)
      ? raw.likedDramas.filter((id): id is number => typeof id === "number")
      : [],
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session safely
    const parsed = safeParseJSON<Partial<User> | null>(localStorage.getItem("kdrama_user"), null)
    const validUser = normalizeUser(parsed)
    if (validUser) {
      setUser(validUser)
    } else if (localStorage.getItem("kdrama_user")) {
      localStorage.removeItem("kdrama_user")
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const normalizedEmail = email.trim().toLowerCase()
    const savedUsers = safeParseJSON<StoredUser[]>(localStorage.getItem("kdrama_users"), [])
    const existingUser = Array.isArray(savedUsers)
      ? savedUsers.find(
          (u) =>
            typeof u.email === "string" &&
            u.email.trim().toLowerCase() === normalizedEmail &&
            u.password === password
        )
      : undefined

    if (existingUser) {
      const userData = normalizeUser(existingUser)
      if (!userData) return false
      setUser(userData)
      localStorage.setItem("kdrama_user", JSON.stringify(userData))
      return true
    }

    return false
  }

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const normalizedEmail = email.trim().toLowerCase()
    const trimmedName = name.trim()
    const rawUsers = safeParseJSON<StoredUser[]>(localStorage.getItem("kdrama_users"), [])
    const savedUsers = Array.isArray(rawUsers) ? rawUsers : []
    const exists = savedUsers.some(
      (u) => typeof u.email === "string" && u.email.trim().toLowerCase() === normalizedEmail
    )

    if (exists) {
      return false
    }

    const newUser: StoredUser = {
      id: generateId(),
      email: normalizedEmail,
      password,
      name: trimmedName,
      avatar: null,
      birthday: null,
      gender: null,
      likedDramas: [],
    }

    savedUsers.push(newUser)
    localStorage.setItem("kdrama_users", JSON.stringify(savedUsers))

    const userData: User = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      avatar: null,
      birthday: null,
      gender: null,
      likedDramas: [],
    }
    setUser(userData)
    localStorage.setItem("kdrama_user", JSON.stringify(userData))

    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("kdrama_user")
  }

  const updateProfile = (data: Partial<User>) => {
    if (!user) return

    const updatedUser: User = { ...user, ...data }
    setUser(updatedUser)
    localStorage.setItem("kdrama_user", JSON.stringify(updatedUser))

    // Also update in users list
    const rawUsers = safeParseJSON<StoredUser[]>(localStorage.getItem("kdrama_users"), [])
    const savedUsers = Array.isArray(rawUsers) ? rawUsers : []
    const userIndex = savedUsers.findIndex((u) => u.id === user.id)
    if (userIndex !== -1) {
      savedUsers[userIndex] = { ...savedUsers[userIndex], ...data }
      localStorage.setItem("kdrama_users", JSON.stringify(savedUsers))
    }
  }

  const toggleLikeDrama = (dramaId: number) => {
    if (!user) return

    const likedDramas = user.likedDramas.includes(dramaId)
      ? user.likedDramas.filter((id) => id !== dramaId)
      : [...user.likedDramas, dramaId]

    updateProfile({ likedDramas })
  }

  const isLiked = (dramaId: number): boolean => {
    return user?.likedDramas.includes(dramaId) || false
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
        toggleLikeDrama,
        isLiked,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
