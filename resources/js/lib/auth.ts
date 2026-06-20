import axios from 'axios'
import { configureAuth } from 'react-query-auth'
import z from 'zod'

import { env } from '@/config/env'
import type { AuthResponse, User } from '@/types/api'

import { api } from './api-client'

const getUser = async (): Promise<User> => {
  const response = await api.get('/auth/me')

  return response.data
}

const logout = (): Promise<void> => {
  return api.post('/auth/logout')
}

export const registerInputSchema = z.object({
  name: z.string().min(4),
  email: z.email(),
  password: z.string().min(8),
})

export type RegisterInput = z.infer<typeof registerInputSchema>

const registerWithEmailAndPassword = (
  data: RegisterInput,
): Promise<AuthResponse> => {
  return api.post('/auth/register', data)
}

export const loginInputSchema = z.object({
  email: z.email(),
  password: z.string(),
  remember: z.boolean().optional().default(false),
})

export type LoginInput = z.infer<typeof loginInputSchema>

const loginWithEmailAndPassword = (data: LoginInput): Promise<AuthResponse> => {
  axios.get('/sanctum/csrf-cookie')

  return api.post('/auth/login', data)
}

const authConfig = {
  userFn: getUser,
  loginFn: async (data: LoginInput) => {
    const response = await loginWithEmailAndPassword(data)

    console.log(response.message)

    if (response.token) {
      if (data.remember) {
        localStorage.setItem(env.AUTH_COOKIE, response.token)
      } else if (data.remember === false) {
        sessionStorage.setItem(env.AUTH_COOKIE, response.token)
      }
    }

    return response.user
  },
  registerFn: async (data: RegisterInput) => {
    const response = await registerWithEmailAndPassword(data)

    if (response.token) {
      sessionStorage.setItem(env.AUTH_COOKIE, response.token)
    }

    return response.user
  },
  logoutFn: async () => {
    await logout()

    localStorage.removeItem(env.AUTH_COOKIE)
    sessionStorage.removeItem(env.AUTH_COOKIE)
  },
}

export const { useUser, useLogin, useLogout, useRegister, AuthLoader } =
  configureAuth(authConfig)
