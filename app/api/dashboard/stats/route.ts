import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromRequest } from '@/lib/auth'
import { cacheGet, cacheSet } from '@/lib/redis'
import { ApiResponse, DashboardStats } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromRequest(request)

    if (!user) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Try to get from Redis cache first
    const cacheKey = `dashboard:stats:${user.role}`
    const cachedStats = await cacheGet<DashboardStats>(cacheKey)

    if (cachedStats) {
      return NextResponse.json<ApiResponse>({
        success: true,
        data: { ...cachedStats, cached: true },
        message: 'Dashboard stats retrieved from cache',
      })
    }

    // If not in cache, fetch from database
    const [
      totalPatients,
      totalDoctors,
      totalAppointments,
      todayAppointments,
      pendingInvoices,
      totalRevenue,
      activePatients,
      staffCount,
    ] = await Promise.all([
      prisma.patient.count(),
      prisma.doctor.count(),
      prisma.appointment.count(),
      prisma.appointment.count({
        where: {
          scheduledAt: {
            gte: new Date(new Date().setHours(0, 0, 0, 0)),
            lt: new Date(new Date().setHours(23, 59, 59, 999)),
          },
        },
      }),
      prisma.invoice.count({
        where: { paymentStatus: 'PENDING' },
      }),
      prisma.invoice.aggregate({
        _sum: { totalAmount: true },
        where: { paymentStatus: 'PAID' },
      }),
      prisma.patient.count({
        where: { user: { isActive: true } },
      }),
      prisma.user.count({
        where: {
          role: { in: ['DOCTOR', 'NURSE', 'RECEPTIONIST', 'PHARMACIST', 'LAB_TECHNICIAN'] },
          isActive: true,
        },
      }),
    ])

    const stats: DashboardStats = {
      totalPatients,
      totalDoctors,
      totalAppointments,
      todayAppointments,
      pendingInvoices,
      totalRevenue: totalRevenue._sum.totalAmount?.toNumber() || 0,
      activePatients,
      staffCount,
    }

    // Cache the stats for 5 minutes
    await cacheSet(cacheKey, stats, 300)

    return NextResponse.json<ApiResponse>({
      success: true,
      data: { ...stats, cached: false },
      message: 'Dashboard stats retrieved successfully',
    })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
