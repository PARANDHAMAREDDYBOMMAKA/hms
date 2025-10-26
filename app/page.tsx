import Link from 'next/link'
import { FaUserMd, FaCalendarCheck, FaFileMedical, FaFlask, FaPills, FaChartLine, FaCheckCircle, FaStar, FaRocket, FaBolt, FaShieldAlt } from 'react-icons/fa'
import { HiSparkles, HiLightningBolt } from 'react-icons/hi'
import { MdSpeed, MdLocalHospital } from 'react-icons/md'
import Carousel from '@/components/ui/Carousel'

const hospitalImages = [
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
  'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80',
  'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=800&q=80',
  'https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?w=800&q=80',
  'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80',
  'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80',
  'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&q=80',
  'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80',
]

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-green-50">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-blue-100 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <Link href="/" className="flex items-center gap-4">
              <div className="bg-linear-to-br from-blue-600 to-green-600 p-4 rounded-2xl shadow-xl transform hover:scale-110 transition-all">
                <MdLocalHospital className="h-8 w-8 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-black text-blue-900">
                    HealthCare
                  </span>
                  <span className="text-3xl font-black text-green-600">HMS</span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-xs font-bold text-blue-600">
                    Trusted Worldwide
                  </span>
                </div>
              </div>
            </Link>
            <div className="flex items-center gap-6">
              <Link
                href="/login"
                className="text-blue-600 hover:text-blue-700 font-bold transition-all px-6 py-3 hover:bg-blue-50 rounded-xl"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="bg-linear-to-r from-blue-600 to-green-600 text-white px-10 py-4 rounded-2xl hover:shadow-2xl transition-all font-black text-lg flex items-center gap-3 shadow-lg hover:from-blue-700 hover:to-green-700"
              >
                <HiLightningBolt className="h-6 w-6" />
                Get Started
                <FaRocket className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-linear-to-r from-blue-100 to-green-100 border-2 border-blue-300 px-6 py-3 rounded-full shadow-lg">
                <HiSparkles className="h-5 w-5 text-blue-600" />
                <span className="font-black text-blue-900">
                  Revolutionizing Healthcare Management
                </span>
                <FaStar className="h-4 w-4 text-green-600" />
              </div>

              {/* Main Heading */}
              <h1 className="text-7xl md:text-8xl font-black leading-tight">
                <span className="text-blue-900 block">
                  Transform Your
                </span>
                <span className="bg-linear-to-r from-blue-600 to-green-600 bg-clip-text text-transparent block mt-2">
                  Healthcare
                </span>
                <span className="text-green-600 block mt-2">Operations</span>
              </h1>

              {/* Description */}
              <p className="text-2xl font-bold text-blue-800 leading-relaxed">
                Experience the future of hospital management with our{' '}
                <span className="text-green-700 font-black">all-in-one platform</span>.
                Streamline workflows, enhance patient care, and boost operational efficiency.
              </p>

              {/* Features Pills */}
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: <FaBolt />, text: 'Lightning Fast', color: 'from-blue-500 to-blue-600' },
                  { icon: <FaCheckCircle />, text: 'Easy Setup', color: 'from-green-500 to-green-600' },
                  { icon: <FaStar />, text: '500+ Reviews', color: 'from-blue-600 to-green-600' },
                ].map((item, index) => (
                  <div key={index} className={`flex items-center gap-3 bg-linear-to-r ${item.color} px-6 py-3 rounded-xl shadow-lg text-white font-black`}>
                    <span className="text-xl">{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-6 pt-4">
                <Link
                  href="/register"
                  className="bg-linear-to-r from-blue-600 to-green-600 text-white px-12 py-6 rounded-2xl hover:shadow-2xl transition-all font-black text-2xl flex items-center gap-4 shadow-xl hover:from-blue-700 hover:to-green-700"
                >
                  <FaRocket className="h-6 w-6" />
                  Get Started Now
                  <HiLightningBolt className="h-6 w-6" />
                </Link>
                <Link
                  href="#features"
                  className="bg-white border-3 border-blue-600 text-blue-600 px-12 py-6 rounded-2xl hover:bg-blue-50 transition-all font-black text-2xl shadow-xl hover:shadow-2xl"
                >
                  Explore Features
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                {[
                  { number: '500+', label: 'Hospitals', color: 'from-blue-600 to-blue-700' },
                  { number: '50K+', label: 'Users', color: 'from-green-600 to-green-700' },
                  { number: '99.9%', label: 'Uptime', color: 'from-blue-600 to-green-600' },
                ].map((stat, index) => (
                  <div key={index} className="text-center bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-200 hover:border-green-300 transition-all">
                    <div className={`text-5xl font-black bg-linear-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                      {stat.number}
                    </div>
                    <div className="text-blue-700 font-bold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel */}
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-br from-blue-200 to-green-200 rounded-3xl blur-2xl opacity-50"></div>
              <div className="relative h-[700px] transform hover:scale-105 transition-all duration-500 shadow-2xl">
                <Carousel images={hospitalImages} interval={4000} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-24">
            <span className="text-blue-600 font-black text-xl uppercase tracking-wider">Powerful Features</span>
            <h2 className="text-6xl font-black bg-linear-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mt-6 mb-8">
              Everything Your Hospital Needs
            </h2>
            <p className="text-2xl text-blue-800 max-w-4xl mx-auto font-bold">
              From patient care to analytics, experience hospital management{' '}
              <span className="text-green-700 font-black">reimagined</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <FaUserMd className="h-12 w-12" />,
                title: 'Doctor Management',
                description: 'Complete profiles, schedules, and performance analytics',
                color: 'from-blue-500 to-blue-600',
              },
              {
                icon: <FaCalendarCheck className="h-12 w-12" />,
                title: 'Smart Appointments',
                description: 'AI-powered scheduling with automated reminders',
                color: 'from-green-500 to-green-600',
              },
              {
                icon: <FaFileMedical className="h-12 w-12" />,
                title: 'Digital Records',
                description: 'Secure EMR with complete patient history',
                color: 'from-blue-600 to-green-600',
              },
              {
                icon: <FaFlask className="h-12 w-12" />,
                title: 'Lab Management',
                description: 'Track tests and generate detailed reports',
                color: 'from-green-600 to-blue-600',
              },
              {
                icon: <FaPills className="h-12 w-12" />,
                title: 'Pharmacy System',
                description: 'Inventory tracking with smart stock alerts',
                color: 'from-blue-500 to-green-500',
              },
              {
                icon: <FaChartLine className="h-12 w-12" />,
                title: 'Analytics Dashboard',
                description: 'Real-time insights and financial reports',
                color: 'from-green-600 to-blue-700',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-linear-to-br from-blue-50 to-green-50 p-10 rounded-3xl border-2 border-blue-200 hover:border-green-400 transition-all hover:-translate-y-2 shadow-xl hover:shadow-2xl"
              >
                <div className={`bg-linear-to-br ${feature.color} w-24 h-24 rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform shadow-2xl`}>
                  {feature.icon}
                </div>
                <h3 className="text-3xl font-black text-blue-900 mb-4">{feature.title}</h3>
                <p className="text-blue-700 leading-relaxed text-lg font-medium">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-linear-to-br from-blue-100 to-green-100">
        <div className="max-w-6xl mx-auto text-center px-6 lg:px-8">
          {/* Badges */}
          <div className="flex justify-center gap-4 mb-12">
            {[
              { icon: <FaCheckCircle />, text: 'Secure Platform', color: 'from-green-500 to-green-600' },
              { icon: <FaBolt />, text: '5 Min Setup', color: 'from-blue-500 to-blue-600' },
              { icon: <FaStar />, text: 'Top Rated', color: 'from-blue-600 to-green-600' },
            ].map((badge, i) => (
              <div key={i} className={`flex items-center gap-2 bg-linear-to-r ${badge.color} px-6 py-3 rounded-full shadow-lg text-white font-black`}>
                <span className="text-lg">{badge.icon}</span>
                <span>{badge.text}</span>
              </div>
            ))}
          </div>

          <h2 className="text-7xl md:text-8xl font-black mb-6">
            <span className="text-blue-900 block">
              Ready to Revolutionize
            </span>
            <span className="bg-linear-to-r from-blue-600 to-green-600 bg-clip-text text-transparent block mt-2">
              Your Hospital?
            </span>
          </h2>

          <p className="text-2xl text-blue-800 mb-8 font-bold max-w-3xl mx-auto">
            Join <span className="text-green-700 font-black">500+</span> hospitals already using our platform
          </p>

          <p className="text-xl text-blue-700 mb-16 font-bold">
            Start managing your hospital operations more efficiently today
          </p>

          <div className="flex flex-wrap gap-6 justify-center mb-16">
            <Link
              href="/register"
              className="bg-linear-to-r from-blue-600 to-green-600 text-white px-16 py-8 rounded-3xl font-black text-3xl flex items-center gap-4 shadow-2xl hover:scale-105 transition-all hover:from-blue-700 hover:to-green-700"
            >
              <HiSparkles className="h-10 w-10" />
              Get Started Now
              <FaRocket className="h-10 w-10" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { icon: <FaRocket className="h-16 w-16" />, text: 'Quick Setup', color: 'from-blue-500 to-blue-600' },
              { icon: <FaShieldAlt className="h-16 w-16" />, text: 'Secure & Compliant', color: 'from-green-500 to-green-600' },
              { icon: <MdSpeed className="h-16 w-16" />, text: 'Lightning Fast', color: 'from-blue-600 to-green-600' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-xl border-2 border-blue-200 hover:border-green-300 transition-all">
                <div className={`mb-4 bg-linear-to-r ${item.color} bg-clip-text text-transparent flex justify-center`}>{item.icon}</div>
                <div className={`font-black text-xl bg-linear-to-r ${item.color} bg-clip-text text-transparent`}>{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-linear-to-br from-blue-900 to-green-900 py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-16 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-linear-to-br from-blue-600 to-green-600 p-3 rounded-xl shadow-lg">
                  <MdLocalHospital className="h-8 w-8 text-white" />
                </div>
                <span className="text-2xl font-black text-white">HealthCare HMS</span>
              </div>
              <p className="text-blue-100 leading-relaxed font-medium">
                The most advanced hospital management platform trusted worldwide.
              </p>
            </div>
            <div>
              <h4 className="font-black text-2xl text-green-300 mb-6">Product</h4>
              <ul className="space-y-4">
                <li><Link href="#features" className="text-blue-100 hover:text-white transition-colors font-medium">Features</Link></li>
                <li><Link href="/pricing" className="text-blue-100 hover:text-white transition-colors font-medium">Pricing</Link></li>
                <li><Link href="/docs" className="text-blue-100 hover:text-white transition-colors font-medium">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-2xl text-green-300 mb-6">Company</h4>
              <ul className="space-y-4">
                <li><Link href="/about" className="text-blue-100 hover:text-white transition-colors font-medium">About Us</Link></li>
                <li><Link href="/contact" className="text-blue-100 hover:text-white transition-colors font-medium">Contact</Link></li>
                <li><Link href="/careers" className="text-blue-100 hover:text-white transition-colors font-medium">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-2xl text-green-300 mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><Link href="/privacy" className="text-blue-100 hover:text-white transition-colors font-medium">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-blue-100 hover:text-white transition-colors font-medium">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-700/30 pt-10 text-center">
            <p className="text-blue-100 font-medium text-lg">
              &copy; 2025 HealthCare HMS. Built for better healthcare.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
