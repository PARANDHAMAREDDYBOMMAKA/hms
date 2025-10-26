'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  FaUserMd,
  FaUsers,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaChartLine,
  FaHospitalUser,
  FaBell,
  FaSignOutAlt,
  FaClock,
  FaCheckCircle,
  FaExclamationCircle
} from 'react-icons/fa'
import { MdLocalHospital, MdDashboard } from 'react-icons/md'
import { HiSparkles } from 'react-icons/hi'
import { DashboardStats } from '@/types'

export default function AdminDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [cached, setCached] = useState(false)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')

    if (!storedUser || !token) {
      router.push('/login')
      return
    }

    setUser(JSON.parse(storedUser))
    fetchStats(token)
  }, [router])

  const fetchStats = async (token: string) => {
    try {
      const response = await fetch('/api/dashboard/stats', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (data.success) {
        setStats(data.data)
        setCached(data.data.cached || false)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="h-16 w-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-blue-900 font-bold text-xl">Loading Dashboard...</p>
        </div>
      </div>
    )
  }

  const statCards = [
    {
      title: 'Total Patients',
      value: stats?.totalPatients || 0,
      icon: <FaUsers className="h-8 w-8" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
    },
    {
      title: 'Total Doctors',
      value: stats?.totalDoctors || 0,
      icon: <FaUserMd className="h-8 w-8" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
    },
    {
      title: 'Total Appointments',
      value: stats?.totalAppointments || 0,
      icon: <FaCalendarCheck className="h-8 w-8" />,
      color: 'from-blue-600 to-green-600',
      bgColor: 'from-blue-50 to-green-50',
    },
    {
      title: 'Today Appointments',
      value: stats?.todayAppointments || 0,
      icon: <FaClock className="h-8 w-8" />,
      color: 'from-green-600 to-blue-600',
      bgColor: 'from-green-50 to-blue-50',
    },
    {
      title: 'Active Patients',
      value: stats?.activePatients || 0,
      icon: <FaHospitalUser className="h-8 w-8" />,
      color: 'from-blue-500 to-green-500',
      bgColor: 'from-blue-50 to-green-50',
    },
    {
      title: 'Staff Count',
      value: stats?.staffCount || 0,
      icon: <FaUserMd className="h-8 w-8" />,
      color: 'from-green-500 to-blue-500',
      bgColor: 'from-green-50 to-blue-50',
    },
    {
      title: 'Pending Invoices',
      value: stats?.pendingInvoices || 0,
      icon: <FaExclamationCircle className="h-8 w-8" />,
      color: 'from-blue-600 to-blue-700',
      bgColor: 'from-blue-50 to-blue-100',
    },
    {
      title: 'Total Revenue',
      value: `$${stats?.totalRevenue?.toLocaleString() || 0}`,
      icon: <FaMoneyBillWave className="h-8 w-8" />,
      color: 'from-green-600 to-green-700',
      bgColor: 'from-green-50 to-green-100',
    },
  ]

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white border-b border-blue-100 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-linear-to-br from-blue-600 to-green-600 p-3 rounded-2xl shadow-xl">
                <MdLocalHospital className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-blue-900">
                  Healthcare <span className="text-green-600">HMS</span>
                </h1>
                <p className="text-sm text-blue-600 font-bold">Hospital Management System</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              {cached && (
                <div className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-xl border border-green-300">
                  <FaCheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-bold text-green-700">Cached Data</span>
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-black text-blue-900">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-blue-600 font-bold">{user?.role}</p>
                </div>
                <div className="h-12 w-12 bg-linear-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-black text-lg">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-100 hover:bg-red-200 text-red-700 px-6 py-3 rounded-xl transition-all font-bold border border-red-300"
              >
                <FaSignOutAlt className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 bg-linear-to-r from-blue-600 to-green-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="flex items-center gap-4 mb-4">
            <HiSparkles className="h-10 w-10" />
            <h2 className="text-4xl font-black">
              Welcome back, {user?.firstName}!
            </h2>
          </div>
          <p className="text-xl font-medium text-blue-50">
            Here's what's happening with your hospital today
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => (
            <div
              key={index}
              className={`bg-linear-to-br ${card.bgColor} rounded-2xl p-6 border-2 border-blue-200 hover:border-green-400 transition-all hover:-translate-y-1 shadow-xl hover:shadow-2xl`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`bg-linear-to-br ${card.color} p-4 rounded-xl text-white shadow-lg`}>
                  {card.icon}
                </div>
              </div>
              <h3 className="text-blue-700 font-bold text-sm mb-2">{card.title}</h3>
              <p className={`text-4xl font-black bg-linear-to-r ${card.color} bg-clip-text text-transparent`}>
                {card.value}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-3xl p-8 border-2 border-blue-200 shadow-xl mb-8">
          <h3 className="text-2xl font-black text-blue-900 mb-6 flex items-center gap-3">
            <MdDashboard className="h-7 w-7 text-green-600" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Manage Patients', icon: <FaUsers />, href: '/admin/patients', color: 'from-blue-500 to-blue-600' },
              { title: 'Manage Doctors', icon: <FaUserMd />, href: '/admin/doctors', color: 'from-green-500 to-green-600' },
              { title: 'Appointments', icon: <FaCalendarCheck />, href: '/admin/appointments', color: 'from-blue-600 to-green-600' },
              { title: 'Analytics', icon: <FaChartLine />, href: '/admin/analytics', color: 'from-green-600 to-blue-600' },
            ].map((action, index) => (
              <Link
                key={index}
                href={action.href}
                className={`bg-linear-to-r ${action.color} text-white p-6 rounded-xl hover:shadow-2xl transition-all hover:scale-105 flex items-center gap-4 font-black text-lg`}
              >
                <div className="text-3xl">{action.icon}</div>
                <span>{action.title}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 border-2 border-blue-200 shadow-xl">
            <h3 className="text-2xl font-black text-blue-900 mb-6 flex items-center gap-3">
              <FaBell className="h-6 w-6 text-green-600" />
              Recent Notifications
            </h3>
            <div className="space-y-4">
              {[
                { text: 'New patient registration', time: '5 minutes ago', color: 'blue' },
                { text: 'Appointment scheduled', time: '15 minutes ago', color: 'green' },
                { text: 'Lab report available', time: '1 hour ago', color: 'blue' },
              ].map((notification, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-linear-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200"
                >
                  <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                  <div className="flex-1">
                    <p className="font-bold text-blue-900">{notification.text}</p>
                    <p className="text-sm text-blue-600">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border-2 border-blue-200 shadow-xl">
            <h3 className="text-2xl font-black text-blue-900 mb-6 flex items-center gap-3">
              <FaChartLine className="h-6 w-6 text-green-600" />
              System Status
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Database', status: 'Operational', color: 'green' },
                { label: 'Redis Cache', status: 'Operational', color: 'green' },
                { label: 'API Services', status: 'Operational', color: 'green' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-linear-to-r from-green-50 to-green-100 rounded-xl border border-green-200"
                >
                  <span className="font-bold text-blue-900">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-600 animate-pulse"></div>
                    <span className="text-sm font-bold text-green-700">{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
