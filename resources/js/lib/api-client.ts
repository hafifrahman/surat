import Axios, { InternalAxiosRequestConfig } from 'axios'

import { env } from '@/config/env'

function authRequestInterceptor(config: InternalAxiosRequestConfig) {
  const token =
    localStorage.getItem(env.AUTH_COOKIE) ||
    sessionStorage.getItem(env.AUTH_COOKIE)

  if (config.headers) {
    config.headers.Accept = 'application/json'

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }

  config.withCredentials = true
  config.withXSRFToken = true

  return config
}

export const api = Axios.create({
  baseURL: env.API_URL,
})

api.interceptors.request.use(authRequestInterceptor)
api.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    // const message = error.response?.data?.message || error.message

    // message here

    if (error.response?.status === 401) {
      localStorage.removeItem(env.AUTH_COOKIE)
      sessionStorage.removeItem(env.AUTH_COOKIE)
    }

    return Promise.reject(error)
  },
)
