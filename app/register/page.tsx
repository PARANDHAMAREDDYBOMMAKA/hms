'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FaEnvelope, FaLock, FaUser, FaPhone, FaUserMd, FaUserNurse, FaUserPlus } from 'react-icons/fa'
import { MdLocalHospital, MdAdminPanelSettings } from 'react-icons/md'

const roles = [
  { value: 'ADMIN', label: 'Administrator', icon: <MdAdminPanelSettings className="h-6 w-6" />, color: 'blue' },
  { value: 'DOCTOR', label: 'Doctor', icon: <FaUserMd className="h-6 w-6" />, color: 'green' },
  { value: 'NURSE', label: 'Nurse', icon: <FaUserNurse className="h-6 w-6" />, color: 'teal' },
  { value: 'PATIENT', label: 'Patient', icon: <FaUser className="h-6 w-6" />, color: 'indigo' },
  { value: 'RECEPTIONIST', label: 'Receptionist', icon: <FaUser className="h-6 w-6" />, color: 'purple' },
  { value: 'PHARMACIST', label: 'Pharmacist', icon: <FaUser className="h-6 w-6" />, color: 'pink' },
]

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    role: 'PATIENT',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      setLoading(false)
      return
    }

    try {
      const { confirmPassword, ...registerData } = formData
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerData),
      })

      const data = await response.json()

      if (data.success) {
        // Registration successful - redirect to login page
        router.push('/login?registered=true')
      } else {
        setError(data.error || 'Registration failed')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-3xl">
          {/* Logo Section */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-blue-600 to-green-600 p-4 rounded-2xl shadow-xl">
                <MdLocalHospital className="h-8 w-8 text-white" />
              </div>
              <span className="text-3xl font-black text-blue-900">
                HealthCare <span className="text-green-600">HMS</span>
              </span>
            </Link>
            <h2 className="text-2xl font-bold text-blue-900 mt-4">Create Your Account</h2>
            <p className="text-blue-600 mt-2">Join our healthcare platform today</p>
          </div>

          {/* Register Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-blue-100">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
                <p className="text-red-700 font-semibold text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-blue-900 font-bold mb-2">First Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaUser className="h-5 w-5 text-blue-500" />
                    </div>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-blue-50 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all text-blue-900 font-medium placeholder-blue-400"
                      placeholder="First name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-blue-900 font-bold mb-2">Last Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaUser className="h-5 w-5 text-blue-500" />
                    </div>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-blue-50 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all text-blue-900 font-medium placeholder-blue-400"
                      placeholder="Last name"
                    />
                  </div>
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-blue-900 font-bold mb-2">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaEnvelope className="h-5 w-5 text-blue-500" />
                    </div>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-blue-50 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all text-blue-900 font-medium placeholder-blue-400"
                      placeholder="Email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-blue-900 font-bold mb-2">Phone (Optional)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaPhone className="h-5 w-5 text-blue-500" />
                    </div>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-blue-50 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all text-blue-900 font-medium placeholder-blue-400"
                      placeholder="Phone"
                    />
                  </div>
                </div>
              </div>

              {/* Role Selection */}
              <div>
                <label className="block text-blue-900 font-bold mb-3">Select Your Role</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {roles.map((role) => (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, role: role.value })}
                      className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                        formData.role === role.value
                          ? 'bg-gradient-to-br from-blue-600 to-green-600 border-green-500 text-white shadow-xl scale-105'
                          : 'bg-white border-blue-200 text-blue-700 hover:border-green-300 hover:shadow-lg'
                      }`}
                    >
                      <div className={formData.role === role.value ? 'text-white' : 'text-blue-600'}>
                        {role.icon}
                      </div>
                      <span className="font-bold text-sm">{role.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Password Fields */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-blue-900 font-bold mb-2">Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaLock className="h-5 w-5 text-blue-500" />
                    </div>
                    <input
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-blue-50 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all text-blue-900 font-medium placeholder-blue-400"
                      placeholder="Password"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-blue-900 font-bold mb-2">Confirm Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaLock className="h-5 w-5 text-blue-500" />
                    </div>
                    <input
                      type="password"
                      required
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-blue-50 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all text-blue-900 font-medium placeholder-blue-400"
                      placeholder="Confirm password"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all font-bold text-lg flex items-center justify-center gap-3 shadow-lg hover:from-blue-700 hover:to-green-700"
              >
                {loading ? (
                  <div className="h-6 w-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <FaUserPlus className="h-5 w-5" />
                    Create Account
                  </>
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-8 text-center">
              <p className="text-blue-900">
                Already have an account?{' '}
                <Link href="/login" className="font-bold text-green-600 hover:text-green-700 transition-colors">
                  Sign In
                </Link>
              </p>
            </div>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-6">
            <Link href="/" className="text-blue-600 hover:text-green-600 font-bold transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
