// Simple in-memory authentication for demo
// In production, use proper authentication library

interface StoredUser extends Omit<User, "password"> {
  passwordHash: string
}

const users: StoredUser[] = [
  {
    id: "1",
    email: "admin@library.com",
    passwordHash: "admin123", // In production: bcrypt hash
    fullName: "Admin User",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export const authService = {
  login: async (email: string, password: string) => {
    const user = users.find((u) => u.email === email)
    if (!user || user.passwordHash !== password) {
      throw new Error("Invalid credentials")
    }
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    }
  },

  register: async (email: string, password: string, fullName: string, role: UserRole = "reader") => {
    if (users.find((u) => u.email === email)) {
      throw new Error("Email already exists")
    }

    const newUser: StoredUser = {
      id: String(users.length + 1),
      email,
      passwordHash: password,
      fullName,
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    users.push(newUser)
    return {
      id: newUser.id,
      email: newUser.email,
      fullName: newUser.fullName,
      role: newUser.role,
    }
  },

  getCurrentUser: (email: string) => {
    const user = users.find((u) => u.email === email)
    if (!user) return null
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    }
  },
}

// Import User type
import type { User, UserRole } from "./types"
