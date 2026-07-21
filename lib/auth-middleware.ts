import { NextRequest } from 'next/server'
import { verifyAccessToken } from './jwt'
import { JWTPayload } from './jwt'

export async function getAuthUser(request: NextRequest): Promise<JWTPayload | null> {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null
    }

    const token = authHeader.substring(7)
    const payload = await verifyAccessToken(token)
    return payload
  } catch {
    return null
  }
}

export async function requireAuth(request: NextRequest): Promise<JWTPayload | null> {
  const user = await getAuthUser(request)
  return user
}
