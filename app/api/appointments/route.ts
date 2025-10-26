import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'
import { cacheGet, cacheSet, cacheInvalidatePattern } from '@/lib/redis'
import { ApiResponse } from '@/types'

const createAppointmentSchema = z.object({
  patientId: z.string(),
  doctorId: z.string(),
  scheduledAt: z.string(),
  reason: z.string(),
  notes: z.string().optional(),
})

// GET /api/appointments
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
    const status = searchParams.get('status')
    const skip = (page - 1) * limit

    const cacheKey = `appointments:list:${page}:${limit}:${status || 'all'}:${user.role}:${user.userId}`
    const cached = await cacheGet(cacheKey)
    if (cached) {
      return NextResponse.json<ApiResponse>({
        success: true,
        data: cached,
        message: 'Appointments retrieved from cache',
      })
    }

    let where: any = status ? { status } : {}

    // Filter based on role
    if (user.role === 'DOCTOR') {
      const doctor = await prisma.doctor.findUnique({ where: { userId: user.userId } })
      if (doctor) where.doctorId = doctor.id
    } else if (user.role === 'PATIENT') {
      const patient = await prisma.patient.findUnique({ where: { userId: user.userId } })
      if (patient) where.patientId = patient.id
    }

    const [appointments, total] = await Promise.all([
      prisma.appointment.findMany({
        where,
        skip,
        take: limit,
        include: {
          patient: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                  email: true,
                  phone: true,
                },
              },
            },
          },
          doctor: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                  email: true,
                },
              },
            },
          },
        },
        orderBy: { scheduledAt: 'desc' },
      }),
      prisma.appointment.count({ where }),
    ])

    const result = {
      appointments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }

    await cacheSet(cacheKey, result, 180)

    return NextResponse.json<ApiResponse>({
      success: true,
      data: result,
      message: 'Appointments retrieved successfully',
    })
  } catch (error) {
    console.error('Get appointments error:', error)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/appointments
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
    const validatedData = createAppointmentSchema.parse(body)

    const appointment = await prisma.appointment.create({
      data: {
        ...validatedData,
        scheduledAt: new Date(validatedData.scheduledAt),
        status: 'SCHEDULED',
      },
      include: {
        patient: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
        doctor: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
    })

    await cacheInvalidatePattern('appointments:*')

    return NextResponse.json<ApiResponse>(
      {
        success: true,
        data: appointment,
        message: 'Appointment created successfully',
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

    console.error('Create appointment error:', error)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
