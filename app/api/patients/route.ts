import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'
import { cacheGet, cacheSet, cacheInvalidatePattern } from '@/lib/redis'
import { ApiResponse } from '@/types'

const createPatientSchema = z.object({
  userId: z.string(),
  dateOfBirth: z.string(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  address: z.string().optional(),
  bloodGroup: z.string().optional(),
  emergencyContact: z.string().optional(),
})

// GET /api/patients - List all patients with Redis caching
export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    const cacheKey = `patients:list:${page}:${limit}`
    const cached = await cacheGet(cacheKey)
    if (cached) {
      return NextResponse.json<ApiResponse>({
        success: true,
        data: cached,
        message: 'Patients retrieved from cache',
      })
    }

    const [patients, total] = await Promise.all([
      prisma.patient.findMany({
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
              phone: true,
              isActive: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.patient.count(),
    ])

    const result = {
      patients,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }

    await cacheSet(cacheKey, result, 300) // Cache for 5 minutes

    return NextResponse.json<ApiResponse>({
      success: true,
      data: result,
      message: 'Patients retrieved successfully',
    })
  } catch (error) {
    console.error('Get patients error:', error)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/patients - Create new patient
export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = createPatientSchema.parse(body)

    const patient = await prisma.patient.create({
      data: {
        ...validatedData,
        dateOfBirth: new Date(validatedData.dateOfBirth),
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
      },
    })

    // Invalidate cache
    await cacheInvalidatePattern('patients:*')

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: patient,
        message: 'Patient created successfully',
      },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error('Create patient error:', error)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
