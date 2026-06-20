export type BaseEntity = {
  id: string
  created_at: number
  updated_at: number
}

export type Entity<T> = {
  [K in keyof T]: T[K]
} & BaseEntity

export type User = Entity<{
  name: string
  email: string
  password: string
  role: 'ADMIN' | 'USER'
}>

export type AuthResponse = {
  token: string
  user: User
  message: string
}
