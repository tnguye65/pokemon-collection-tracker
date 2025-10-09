import { createContext } from 'react'

interface User {
  username: string
  email: string
}

interface AuthContextType {
  user: User | null
  login: (userData: User) => void
  register: (userData: User) => Promise<void>
  logout: () => void
  isLoading: boolean
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export type { User, AuthContextType }