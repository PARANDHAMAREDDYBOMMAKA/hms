import { NextRequest, NextResponse } from 'next/server'
import { getUserFromRequest, checkRole } from '@/lib/auth'
import { UserRole } from '@prisma/client'
import { ApiResponse } from '@/types'

export function withAuth(
  handler: (request: NextRequest, context?: any) => Promise<NextResponse>,
  allowedRoles?: UserRole[]
) {
  return async (request: NextRequest, context?: any) => {
    try {
      const user = await getUserFromRequest(request)

      if (!user) {
        return NextResponse.json<ApiResponse>(
          { success: false, error: 'Unauthorized - Please login' },
          { status: 401 }
        )
      }

      if (allowedRoles && !checkRole(user, allowedRoles)) {
        return NextResponse.json<ApiResponse>(
          { success: false, error: 'Forbidden - Insufficient permissions' },
          { status: 403 }
        )
      }

      const requestWithUser = request as NextRequest & { user: typeof user }
      requestWithUser.user = user

      return handler(requestWithUser, context)
    } catch (error) {
      console.error('Auth middleware error:', error)
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Internal server error' },
        { status: 500 }
      )
    }
  }
}
