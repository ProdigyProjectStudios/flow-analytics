import { createContext, useContext, useEffect, useState } from 'react'

interface User {
  id: string
  email: string
  created_at: string
}

interface Profile {
  id: string
  email: string
  first_name: string | null
  last_name: string | null
  company: string | null
  role: string
  avatar_url: string | null
}

interface Session {
  user: User
  access_token?: string
  refresh_token?: string
}

interface AuthError {
  message: string
}

interface AuthContextType {
  user: User | null
  profile: Profile | null
  session: Session | null
  loading: boolean
  signUp: (email: string, password: string, metadata: any) => Promise<{ error: AuthError | null }>
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signOut: () => Promise<{ error: AuthError | null }>
  updateProfile: (updates: Partial<Profile>) => Promise<{ error: any | null }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    console.warn('useAuth used outside of AuthProvider, using defaults')
    return {
      user: null,
      profile: null,
      session: null,
      loading: false,
      signUp: async () => ({ error: { message: 'Auth not available' } as AuthError }),
      signIn: async () => ({ error: { message: 'Auth not available' } as AuthError }),
      signOut: async () => ({ error: { message: 'Auth not available' } as AuthError }),
      updateProfile: async () => ({ error: 'Auth not available' })
    }
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

// In-memory user database
const DEMO_USERS = [
  {
    id: 'admin-123',
    email: 'admin@flowanalytics.com',
    password: 'demo123',
    profile: {
      id: 'admin-123',
      email: 'admin@flowanalytics.com',
      first_name: 'Admin',
      last_name: 'User',
      company: 'Flow Analytics',
      role: 'admin',
      avatar_url: null
    }
  },
  {
    id: 'manager-456',
    email: 'manager@flowanalytics.com',
    password: 'demo123',
    profile: {
      id: 'manager-456',
      email: 'manager@flowanalytics.com',
      first_name: 'Manager',
      last_name: 'User',
      company: 'GrowthCo Agency',
      role: 'manager',
      avatar_url: null
    }
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440000',
    email: 'user@flowanalytics.com',
    password: 'demo123',
    profile: {
      id: '550e8400-e29b-41d4-a716-446655440000',
      email: 'user@flowanalytics.com',
      first_name: 'Client',
      last_name: 'User',
      company: 'TechCorp Solutions',
      role: 'user',
      avatar_url: null
    }
  }
]

// Memory storage for additional users
let memoryUsers = [...DEMO_USERS]

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session in localStorage
    const savedSession = localStorage.getItem('memory-auth-session')
    if (savedSession) {
      try {
        const sessionData = JSON.parse(savedSession)
        const foundUser = memoryUsers.find(u => u.id === sessionData.userId)
        if (foundUser) {
          const userObj: User = {
            id: foundUser.id,
            email: foundUser.email,
            created_at: new Date().toISOString()
          }
          setUser(userObj)
          setProfile(foundUser.profile)
          setSession({ user: userObj })
        } else {
          // Remove invalid session
          localStorage.removeItem('memory-auth-session')
        }
      } catch (error) {
        console.error('Error restoring session:', error)
        localStorage.removeItem('memory-auth-session')
      }
    }
    setLoading(false)
  }, [])

  const signUp = async (email: string, password: string, metadata: any): Promise<{ error: AuthError | null }> => {
    // Check if user already exists
    const existingUser = memoryUsers.find(u => u.email === email)
    if (existingUser) {
      return { error: { message: 'User already exists' } }
    }

    // Create new user
    const newUserId = `user-${Date.now()}`
    const newUser = {
      id: newUserId,
      email,
      password,
      profile: {
        id: newUserId,
        email,
        first_name: metadata.firstName || null,
        last_name: metadata.lastName || null,
        company: metadata.company || null,
        role: 'user',
        avatar_url: null
      }
    }

    memoryUsers.push(newUser)

    // Auto sign in the new user
    const userObj: User = {
      id: newUser.id,
      email: newUser.email,
      created_at: new Date().toISOString()
    }

    setUser(userObj)
    setProfile(newUser.profile)
    setSession({ user: userObj })

    // Save session to localStorage
    localStorage.setItem('memory-auth-session', JSON.stringify({ userId: newUser.id }))

    return { error: null }
  }

  const signIn = async (email: string, password: string): Promise<{ error: AuthError | null }> => {
    console.log('🎯 Memory Auth Login Attempt:', { email, password })

    // Find user in memory database
    const foundUser = memoryUsers.find(u => u.email === email && u.password === password)

    if (!foundUser) {
      return { error: { message: 'Invalid email or password' } }
    }

    const userObj: User = {
      id: foundUser.id,
      email: foundUser.email,
      created_at: new Date().toISOString()
    }

    console.log('✅ Memory Login Successful:', { user: userObj, profile: foundUser.profile })

    setUser(userObj)
    setProfile(foundUser.profile)
    setSession({ user: userObj })

    // Save session to localStorage
    localStorage.setItem('memory-auth-session', JSON.stringify({ userId: foundUser.id }))

    return { error: null }
  }

  const signOut = async (): Promise<{ error: AuthError | null }> => {
    setUser(null)
    setProfile(null)
    setSession(null)
    localStorage.removeItem('memory-auth-session')
    return { error: null }
  }

  const updateProfile = async (updates: Partial<Profile>): Promise<{ error: any | null }> => {
    if (!user) return { error: 'No user logged in' }

    // Find and update user in memory
    const userIndex = memoryUsers.findIndex(u => u.id === user.id)
    if (userIndex === -1) return { error: 'User not found' }

    memoryUsers[userIndex].profile = { ...memoryUsers[userIndex].profile, ...updates }
    setProfile(prev => prev ? { ...prev, ...updates } : null)

    return { error: null }
  }

  const value = {
    user,
    profile,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}