import { UserRole } from '@prisma/client'

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface DashboardStats {
  totalPatients: number
  totalDoctors: number
  totalAppointments: number
  todayAppointments: number
  pendingInvoices: number
  totalRevenue: number
  activePatients: number
  staffCount: number
}

export interface NavItem {
  title: string
  href: string
  icon: any
  roles: UserRole[]
}

export interface User {
  id: string
  email: string
  role: UserRole
  firstName: string
  lastName: string
  phone?: string
  image?: string
  isActive: boolean
}
