'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FaEnvelope, FaLock, FaSignInAlt, FaCheckCircle } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import { MdLocalHospital } from 'react-icons/md'

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    // Check if user just registered
    const params = new URLSearchParams(window.location.search)
    if (params.get('registered') === 'true') {
      setSuccessMessage('Registration successful! Please login with your credentials.')
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    console.log('Login form submitted with data:', { email: formData.email })

    try {
      console.log('Sending request to /api/auth/login...')
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      console.log('Response status:', response.status)
      const data = await response.json()
      console.log('Response data:', data)

      if (data.success) {
        console.log('Login successful, storing token and user data')
        localStorage.setItem('token', data.data.token)
        localStorage.setItem('user', JSON.stringify(data.data.user))

        // Redirect based on role
        const role = data.data.user.role
        console.log('Redirecting user with role:', role)

        // Role-based routing
        switch (role) {
          case 'ADMIN':
            router.push('/admin/dashboard')
            break
          case 'DOCTOR':
            router.push('/doctor/dashboard')
            break
          case 'PATIENT':
            router.push('/patient/dashboard')
            break
          case 'NURSE':
            router.push('/nurse/dashboard')
            break
          case 'RECEPTIONIST':
          case 'PHARMACIST':
          case 'LAB_TECHNICIAN':
            router.push('/admin/dashboard')
            break
          default:
            router.push('/admin/dashboard')
        }
      } else {
        console.error('Login failed:', data.error)
        setError(data.error || 'Login failed')
      }
    } catch (err) {
      console.error('Login error:', err)
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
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
            <h2 className="text-2xl font-bold text-blue-900 mt-4">Welcome Back</h2>
            <p className="text-blue-600 mt-2">Sign in to access your dashboard</p>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-blue-100">
            {successMessage && (
              <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
                <p className="text-green-700 font-semibold text-sm">{successMessage}</p>
              </div>
            )}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
                <p className="text-red-700 font-semibold text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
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
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              {/* Password Input */}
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
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end">
                <Link href="/forgot-password" className="text-green-600 hover:text-green-700 font-bold text-sm">
                  Forgot Password?
                </Link>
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
                    <FaSignInAlt className="h-5 w-5" />
                    Sign In
                  </>
                )}
              </button>
            </form>

            {/* Register Link */}
            <div className="mt-8 text-center">
              <p className="text-blue-900">
                Don't have an account?{' '}
                <Link href="/register" className="font-bold text-green-600 hover:text-green-700 transition-colors">
                  Create Account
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
