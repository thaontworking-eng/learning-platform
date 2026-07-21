import { NextResponse } from 'next/server'
import { ApiResponse } from '@/types'

export function successResponse<T>(
  data: T,
  message: string = 'Success',
  status: number = 200
) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    } as ApiResponse<T>,
    { status }
  )
}

export function errorResponse(
  message: string,
  error: string = 'ERROR',
  status: number = 400,
  details?: Record<string, any>
) {
  return NextResponse.json(
    {
      success: false,
      message,
      error,
      ...(details && { details }),
    },
    { status }
  )
}

export function unauthorizedResponse(message: string = 'Unauthorized') {
  return errorResponse(message, 'UNAUTHORIZED', 401)
}

export function forbiddenResponse(message: string = 'Access denied') {
  return errorResponse(message, 'FORBIDDEN', 403)
}

export function notFoundResponse(message: string = 'Not found') {
  return errorResponse(message, 'NOT_FOUND', 404)
}

export function validationError(
  message: string = 'Validation error',
  details?: Record<string, any>
) {
  return errorResponse(message, 'VALIDATION_ERROR', 400, details)
}

export function serverError(message: string = 'Internal server error') {
  return errorResponse(message, 'INTERNAL_SERVER_ERROR', 500)
}
