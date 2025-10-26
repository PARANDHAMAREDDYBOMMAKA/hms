import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'
import { cacheGet, cacheSet, cacheInvalidatePattern } from '@/lib/redis'
import { ApiResponse } from '@/types'

const createDoctorSchema = z.object({
  userId: z.string(),
  specialization: z.string(),
  licenseNumber: z.string(),
  qualification: z.string(),
  experienceYears: z.number().int().min(0),
  consultationFee: z.number().positive(),
})

// GET /api/doctors - List all doctors with Redis caching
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
    const specialization = searchParams.get('specialization')
    const skip = (page - 1) * limit

    const cacheKey = `doctors:list:${page}:${limit}:${specialization || 'all'}`
    const cached = await cacheGet(cacheKey)
    if (cached) {
      return NextResponse.json<ApiResponse>({
        success: true,
        data: cached,
        message: 'Doctors retrieved from cache',
      })
    }

    const where = specialization ? { specialization } : {}

    const [doctors, total] = await Promise.all([
      prisma.doctor.findMany({
        where,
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
      prisma.doctor.count({ where }),
    ])

    const result = {
      doctors,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }

    await cacheSet(cacheKey, result, 300)

    return NextResponse.json<ApiResponse>({
      success: true,
      data: result,
      message: 'Doctors retrieved successfully',
    })
  } catch (error) {
    console.error('Get doctors error:', error)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/doctors - Create new doctor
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
    const validatedData = createDoctorSchema.parse(body)

    const doctor = await prisma.doctor.create({
      data: validatedData,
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

    await cacheInvalidatePattern('doctors:*')

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: doctor,
        message: 'Doctor created successfully',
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

    console.error('Create doctor error:', error)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
