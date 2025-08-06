import { useState, useEffect } from 'react'
import { useQuery } from 'react-query'
import { authService } from '@/services/authService'

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const { data: user, isLoading: userLoading } = useQuery(
    'user',
    authService.getCurrentUser,
    {
      retry: false,
      onSuccess: (data) => {
        setIsAuthenticated(!!data)
      },
      onError: () => {
        setIsAuthenticated(false)
      },
    }
  )

  useEffect(() => {
    if (!userLoading) {
      setIsLoading(false)
    }
  }, [userLoading])

  const login = async (email: string, password: string) => {
    try {
      const response = await authService.login(email, password)
      setIsAuthenticated(true)
      return response
    } catch (error) {
      setIsAuthenticated(false)
      throw error
    }
  }

  const logout = () => {
    authService.logout()
    setIsAuthenticated(false)
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  }
} 