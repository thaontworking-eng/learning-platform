'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { User } from '@/types'

export const useAuth = () => {
  const router = useRouter()
  const { user, isLoading, login, logout, setUser, checkAuth } = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const handleLogout = async () => {
    await logout()
    router.push('/auth/login')
  }

  const requireAuth = () => {
    if (!isLoading && !user) {
      router.push('/auth/login')
    }
  }

  return {
    user,
    isLoading,
    login,
    logout: handleLogout,
    setUser,
    requireAuth,
    isAuthenticated: !!user,
  }
}

export default useAuth
