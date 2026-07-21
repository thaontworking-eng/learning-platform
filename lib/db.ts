// lib/db.ts
// Database helpers - will be replaced with actual PostgreSQL client later

import { User } from '@/types'

// Global user storage using WeakMap to persist across hot reloads in dev mode
declare global {
  var users: Map<string, User & { password_hash: string }>
}

if (!globalThis.users) {
  globalThis.users = new Map()
}

const users = globalThis.users

export async function getUserById(userId: string): Promise<User | null> {
  // TODO: Replace with actual database query
  // const user = await db.query('SELECT * FROM users WHERE id = $1', [userId])
  const user = users.get(userId)
  if (!user) return null

  const { password_hash, ...rest } = user
  return rest as User
}

export async function getUserByEmail(email: string): Promise<(User & { password_hash: string }) | null> {
  // TODO: Replace with actual database query
  // const user = await db.query('SELECT * FROM users WHERE email = $1', [email])
  for (const user of users.values()) {
    if (user.email === email) return user
  }
  return null
}

export async function createUser(
  email: string,
  passwordHash: string,
  fullName: string
): Promise<User> {
  // TODO: Replace with actual database query
  // const user = await db.query(
  //   'INSERT INTO users (email, password_hash, full_name, auth_provider) VALUES ($1, $2, $3, $4) RETURNING *',
  //   [email, passwordHash, fullName, 'email']
  // )

  const id = crypto.randomUUID()
  const user: User & { password_hash: string } = {
    id,
    email,
    password_hash: passwordHash,
    fullName: fullName,
    phone: undefined,
    authProvider: 'email',
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  users.set(id, user)

  const { password_hash, ...rest } = user
  return rest as User
}

export async function updateUser(
  userId: string,
  data: Partial<User>
): Promise<User | null> {
  // TODO: Replace with actual database query
  const user = users.get(userId)
  if (!user) return null

  const updated = {
    ...user,
    ...data,
    updatedAt: new Date(),
  }

  users.set(userId, updated)

  const { password_hash, ...rest } = updated
  return rest as User
}
