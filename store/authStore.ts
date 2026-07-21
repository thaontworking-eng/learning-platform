'use client'

import { create } from 'zustand'
import { User, AuthToken } from '@/types'
import apiClient from '@/utils/api'

interface AuthState {
  user: User | null
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  signup: (email: string, password: string, fullName: string) => Promise<void>
  setUser: (user: User | null) => void
  checkAuth: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  error: null,

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null })
    try {
      const response = await apiClient.post('/api/auth/login', {
        email,
        password,
      })

      const { accessToken, refreshToken, user } = response.data

      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', refreshToken)

      set({ user, isLoading: false })
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Login failed'
      set({ error: errorMessage, isLoading: false })
      throw error
    }
  },

  logout: async () => {
    try {
      await apiClient.post('/api/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    }

    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    set({ user: null })
  },

  signup: async (email: string, password: string, fullName: string) => {
    set({ isLoading: true, error: null })
    try {
      const response = await apiClient.post('/api/auth/signup', {
        email,
        password,
        fullName,
      })

      const { accessToken, refreshToken, user } = response.data.data

      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('refreshToken', refreshToken)

      set({ user, isLoading: false })
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Signup failed'
      set({ error: errorMessage, isLoading: false })
      throw error
    }
  },

  setUser: (user: User | null) => {
    set({ user })
  },

  checkAuth: async () => {
    try {
      const response = await apiClient.get('/api/auth/me')
      set({ user: response.data, isLoading: false })
    } catch (error) {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      set({ user: null, isLoading: false })
    }
  },

  clearError: () => {
    set({ error: null })
  },
}))
