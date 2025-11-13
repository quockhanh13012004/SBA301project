// Local storage wrapper
export const storage = {
  getUser: (key = "currentUser") => {
    if (typeof window === "undefined") return null
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  },

  setUser: (user: any, key = "currentUser") => {
    if (typeof window === "undefined") return
    localStorage.setItem(key, JSON.stringify(user))
  },

  removeUser: (key = "currentUser") => {
    if (typeof window === "undefined") return
    localStorage.removeItem(key)
  },

  getToken: () => {
    if (typeof window === "undefined") return null
    return localStorage.getItem("authToken")
  },

  setToken: (token: string) => {
    if (typeof window === "undefined") return
    localStorage.setItem("authToken", token)
  },

  removeToken: () => {
    if (typeof window === "undefined") return
    localStorage.removeItem("authToken")
  },
}
