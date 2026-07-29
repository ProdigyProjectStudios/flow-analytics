import { createContext, useContext, useEffect, useState } from 'react'
import { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

interface Profile {
  id: string
  email: string
  first_name: string | null
  last_name: string | null
  company: string | null
  role: string
  avatar_url: string | null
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
    // Return safe defaults instead of throwing
    console.warn('useAuth used outside of AuthProvider, using defaults')
    return {
      user: null,
      profile: null,
      session: null,
      loading: false,
      signUp: async () => ({ error: new Error('Auth not available') as any }),
      signIn: async () => ({ error: new Error('Auth not available') as any }),
      signOut: async () => ({ error: new Error('Auth not available') as any }),
      updateProfile: async () => ({ error: 'Auth not available' })
    }
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  // Demo mode when Supabase is not configured  
  const isDemoMode = !import.meta.env.VITE_SUPABASE_URL || 
    import.meta.env.VITE_SUPABASE_URL === 'your_supabase_project_url' ||
    import.meta.env.VITE_SUPABASE_URL.includes('your-project') ||
    import.meta.env.VITE_SUPABASE_ANON_KEY === 'your_supabase_anon_key'
    
  console.log('🔧 Auth Context Initialized:', { 
    isDemoMode, 
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
    supabaseKey: import.meta.env.VITE_SUPABASE_ANON_KEY?.substring(0, 20) + '...'
  });

  useEffect(() => {
    if (isDemoMode) {
      // Demo mode: provide mock user and profile
      const mockUser = {
        id: 'demo-user-123',
        email: 'demo@analyticspro.com',
        created_at: new Date().toISOString()
      } as User
      
      const mockProfile: Profile = {
        id: 'demo-user-123',
        email: 'demo@analyticspro.com',
        first_name: 'Demo',
        last_name: 'User',
        company: 'Demo Agency',
        role: 'admin',
        avatar_url: null
      }

      setUser(mockUser)
      setProfile(mockProfile)
      setSession({ user: mockUser } as Session)
      setLoading(false)
      return
    }

    // Real Supabase integration
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchProfile(session.user.id)
      }
      setLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      
      if (session?.user) {
        await fetchProfile(session.user.id)
      } else {
        setProfile(null)
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) {
        console.error('Error fetching profile:', error)
        return
      }

      setProfile(data)
    } catch (error) {
      console.error('Error fetching profile:', error)
    }
  }

  const signUp = async (email: string, password: string, metadata: any) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata
      }
    })

    if (!error && data.user) {
      // Create profile record
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: data.user.id,
          email: data.user.email!,
          first_name: metadata.firstName,
          last_name: metadata.lastName,
          company: metadata.company,
          role: 'user'
        })

      if (profileError) {
        console.error('Error creating profile:', profileError)
      }
    }

    return { error }
  }

  const signIn = async (email: string, password: string) => {
    if (isDemoMode) {
      // Demo mode: simulate successful login with different user roles
      console.log('🎯 Demo Mode Login Attempt:', { email, password, isDemoMode });
      
      // Accept any email with demo credentials for demo mode
      if (password !== 'demo123') {
        return { error: { message: 'Invalid demo credentials. Use password: demo123' } as AuthError };
      }
      
      let mockProfile: Profile;
      let userId: string;
      
      // Check email to determine role
      if (email.includes('admin') || email === 'demo@analyticspro.com') {
        userId = 'demo-admin-123';
        mockProfile = {
          id: userId,
          email: email,
          first_name: 'Admin',
          last_name: 'User',
          company: 'Flow Analytics Demo',
          role: 'admin',
          avatar_url: null
        };
      } else if (email.includes('manager')) {
        userId = 'demo-manager-456';
        mockProfile = {
          id: userId,
          email: email,
          first_name: 'Manager',
          last_name: 'User',
          company: 'GrowthCo Agency',
          role: 'manager',
          avatar_url: null
        };
      } else if (email.includes('user') || email.includes('client')) {
        userId = 'demo-user-789';
        mockProfile = {
          id: userId,
          email: email,
          first_name: 'Client',
          last_name: 'User',
          company: 'TechCorp Solutions',
          role: 'user',
          avatar_url: null
        };
      } else {
        // Default to admin for any other email
        userId = 'demo-admin-123';
        mockProfile = {
          id: userId,
          email: email,
          first_name: 'Demo',
          last_name: 'User',
          company: 'Demo Agency',
          role: 'admin',
          avatar_url: null
        };
      }
      
      const mockUser = {
        id: userId,
        email: email,
        created_at: new Date().toISOString()
      } as User;

      console.log('✅ Demo Login Successful:', { user: mockUser, profile: mockProfile });
      
      setUser(mockUser);
      setProfile(mockProfile);
      setSession({ user: mockUser } as Session);
      return { error: null };
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { error }
  }

  const signOut = async () => {
    if (isDemoMode) {
      // Demo mode: simulate logout
      setUser(null)
      setProfile(null)
      setSession(null)
      return { error: null }
    }

    const { error } = await supabase.auth.signOut()
    return { error }
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: 'No user logged in' }

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)

    if (!error) {
      setProfile(prev => prev ? { ...prev, ...updates } : null)
    }

    return { error }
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