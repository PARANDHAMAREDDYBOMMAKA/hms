'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  FaCalendarCheck,
  FaFileMedical,
  FaPills,
  FaFlask,
  FaSignOutAlt,
  FaUser,
  FaClock,
  FaCheckCircle,
} from 'react-icons/fa'
import { MdLocalHospital } from 'react-icons/md'
import { HiSparkles } from 'react-icons/hi'

export default function PatientDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [appointments, setAppointments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')

    if (!storedUser || !token) {
      router.push('/login')
      return
    }

    const userData = JSON.parse(storedUser)
    setUser(userData)
    fetchAppointments(token)
  }, [router])

  const fetchAppointments = async (token: string) => {
    try {
      const response = await fetch('/api/appointments?limit=5', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (data.success) {
        setAppointments(data.data.appointments || [])
      }
    } catch (error) {
      console.error('Error fetching appointments:', error)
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

  const quickActions = [
    {
      title: 'Book Appointment',
      icon: <FaCalendarCheck className="h-8 w-8" />,
      href: '/patient/appointments/book',
      color: 'from-blue-500 to-blue-600',
      description: 'Schedule a new appointment',
    },
    {
      title: 'Medical Records',
      icon: <FaFileMedical className="h-8 w-8" />,
      href: '/patient/medical-records',
      color: 'from-green-500 to-green-600',
      description: 'View your medical history',
    },
    {
      title: 'Prescriptions',
      icon: <FaPills className="h-8 w-8" />,
      href: '/patient/prescriptions',
      color: 'from-blue-600 to-green-600',
      description: 'View your prescriptions',
    },
    {
      title: 'Lab Reports',
      icon: <FaFlask className="h-8 w-8" />,
      href: '/patient/lab-reports',
      color: 'from-green-600 to-blue-600',
      description: 'Access your test results',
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
                <p className="text-sm text-blue-600 font-bold">Patient Portal</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-black text-blue-900">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-blue-600 font-bold">Patient</p>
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
              Welcome, {user?.firstName}!
            </h2>
          </div>
          <p className="text-xl font-medium text-blue-50">
            Manage your health records and appointments
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              href={action.href}
              className={`bg-linear-to-br ${action.color} text-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 border-2 border-white/20`}
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-4 bg-white/20 rounded-xl">
                  {action.icon}
                </div>
                <div>
                  <h3 className="font-black text-xl mb-2">{action.title}</h3>
                  <p className="text-sm text-white/90">{action.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Upcoming Appointments */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 border-2 border-blue-200 shadow-xl">
            <h3 className="text-2xl font-black text-blue-900 mb-6 flex items-center gap-3">
              <FaCalendarCheck className="h-6 w-6 text-green-600" />
              Upcoming Appointments
            </h3>
            <div className="space-y-4">
              {appointments.length > 0 ? (
                appointments.map((appointment, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-linear-to-r from-blue-50 to-green-50 rounded-xl border border-blue-200"
                  >
                    <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-black">
                      {new Date(appointment.scheduledAt).getDate()}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-blue-900">
                        Dr. {appointment.doctor?.user?.firstName} {appointment.doctor?.user?.lastName}
                      </p>
                      <p className="text-sm text-blue-600">
                        {new Date(appointment.scheduledAt).toLocaleDateString()} at{' '}
                        {new Date(appointment.scheduledAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                      appointment.status === 'SCHEDULED'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {appointment.status}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <FaClock className="h-12 w-12 text-blue-300 mx-auto mb-4" />
                  <p className="text-blue-600 font-bold">No upcoming appointments</p>
                  <Link
                    href="/patient/appointments/book"
                    className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition-all"
                  >
                    Book an Appointment
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border-2 border-blue-200 shadow-xl">
            <h3 className="text-2xl font-black text-blue-900 mb-6 flex items-center gap-3">
              <FaUser className="h-6 w-6 text-green-600" />
              Health Summary
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Blood Pressure', value: '120/80 mmHg', status: 'Normal', color: 'green' },
                { label: 'Heart Rate', value: '72 bpm', status: 'Normal', color: 'green' },
                { label: 'Blood Sugar', value: '95 mg/dL', status: 'Normal', color: 'green' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-linear-to-r from-green-50 to-green-100 rounded-xl border border-green-200"
                >
                  <div>
                    <p className="font-bold text-blue-900">{item.label}</p>
                    <p className="text-sm text-blue-600">{item.value}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCheckCircle className={`h-5 w-5 text-${item.color}-600`} />
                    <span className={`text-sm font-bold text-${item.color}-700`}>{item.status}</span>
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
