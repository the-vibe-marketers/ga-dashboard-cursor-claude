'use client'

import { signOut, useSession } from 'next-auth/react'
import { Button } from '@/components/ui/Button'
import { DateRangePicker } from '@/components/ui/DateRangePicker'
import { 
  Menu,
  LogOut,
  User,
  Calendar,
  RefreshCw
} from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const { data: session } = useSession()
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' })
  }

  return (
    <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>

            {/* Page title */}
            <div className="hidden md:block ml-4">
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Dashboard Overview
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Date Range Picker */}
            <div className="hidden sm:block">
              <DateRangePicker />
            </div>

            {/* Refresh Button */}
            <Button variant="outline" size="icon">
              <RefreshCw className="h-4 w-4" />
            </Button>

            {/* User Menu */}
            <div className="flex items-center space-x-3">
              <div className="hidden sm:block">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600 dark:text-blue-300" />
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-900 dark:text-white font-medium">
                      {session?.user?.name || 'User'}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400">
                      {session?.user?.email}
                    </p>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                className="flex items-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {showMobileMenu && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {/* Mobile date picker */}
            <div className="p-2">
              <DateRangePicker />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}