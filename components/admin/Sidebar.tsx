'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MdDashboard, MdLocalHospital, MdPeople, MdEventNote, MdAttachMoney, MdLocalPharmacy, MdScience, MdGroup } from 'react-icons/md'
import { FaUserMd, FaSignOutAlt } from 'react-icons/fa'
import { cn } from '@/utils/cn'

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: MdDashboard },
  { name: 'Patients', href: '/admin/patients', icon: MdPeople },
  { name: 'Doctors', href: '/admin/doctors', icon: FaUserMd },
  { name: 'Appointments', href: '/admin/appointments', icon: MdEventNote },
  { name: 'Billing', href: '/admin/billing', icon: MdAttachMoney },
  { name: 'Pharmacy', href: '/admin/pharmacy', icon: MdLocalPharmacy },
  { name: 'Laboratory', href: '/admin/lab', icon: MdScience },
  { name: 'Staff', href: '/admin/staff', icon: MdGroup },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col bg-slate-900 text-white">
      <div className="flex h-16 items-center gap-2 border-b border-slate-700 px-6">
        <MdLocalHospital className="h-8 w-8 text-primary-400" />
        <span className="text-xl font-bold">HMS Admin</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all',
                isActive
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'text-blue-100 hover:bg-slate-800 hover:text-white'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-slate-700 p-4">
        <button
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-400 hover:bg-slate-800 transition-all"
          onClick={() => {
            localStorage.removeItem('token')
            window.location.href = '/'
          }}
        >
          <FaSignOutAlt className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  )
}
