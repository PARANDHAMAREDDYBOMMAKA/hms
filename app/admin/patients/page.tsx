'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FaUserPlus, FaSearch, FaArrowLeft } from 'react-icons/fa'
import { MdLocalHospital } from 'react-icons/md'

export default function PatientsPage() {
  const router = useRouter()
  const [patients, setPatients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    fetchPatients(token)
  }, [router])

  const fetchPatients = async (token: string) => {
    try {
      const response = await fetch('/api/patients?page=1&limit=50', {
        headers: { 'Authorization': `Bearer ${token}` },
      })
      const data = await response.json()

      if (data.success) {
        setPatients(data.data.patients)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="h-16 w-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-green-50">
      <header className="bg-white border-b border-blue-100 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="text-blue-600 hover:text-blue-700">
              <FaArrowLeft className="h-6 w-6" />
            </Link>
            <MdLocalHospital className="h-10 w-10 text-blue-600" />
            <h1 className="text-3xl font-black text-blue-900">Patient Management</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-blue-200">
          <table className="w-full">
            <thead className="bg-linear-to-r from-blue-600 to-green-600 text-white">
              <tr>
                <th className="px-6 py-4 text-left font-black">Name</th>
                <th className="px-6 py-4 text-left font-black">Email</th>
                <th className="px-6 py-4 text-left font-black">Phone</th>
                <th className="px-6 py-4 text-left font-black">Blood Group</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id} className="border-b border-blue-100 hover:bg-blue-50">
                  <td className="px-6 py-4 font-bold text-blue-900">
                    {patient.user.firstName} {patient.user.lastName}
                  </td>
                  <td className="px-6 py-4 text-blue-700">{patient.user.email}</td>
                  <td className="px-6 py-4 text-blue-700">{patient.user.phone || 'N/A'}</td>
                  <td className="px-6 py-4 text-blue-700">{patient.bloodGroup || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {patients.length === 0 && (
            <div className="text-center py-12">
              <p className="text-blue-600 font-bold text-lg">No patients found</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
