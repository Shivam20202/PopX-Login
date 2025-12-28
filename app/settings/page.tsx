"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/app/context/auth-context"

export default function AccountSettings() {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg p-8 min-h-[900px] flex flex-col justify-start">
        {/* Header with Logout */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
          <Button
            onClick={logout}
            variant="outline"
            className="h-8 px-3 text-sm text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
          >
            Logout
          </Button>
        </div>

        {/* Profile Section */}
        <div className="space-y-6">
          {/* User Info */}
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                <Image
                  src="/woman-avatar-profile.jpg"
                  alt="User avatar"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-purple-600 rounded-full border-2 border-white flex items-center justify-center cursor-pointer hover:bg-purple-700">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
            </div>

            {/* User Details */}
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900">{user.fullName}</h2>
              <p className="text-gray-600 text-sm">{user.email}</p>
            </div>
          </div>

          

          {/* Description */}
          <p className="text-gray-700 text-sm leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore
            Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>

          {/* Bottom Divider */}
          <div className="border-b border-dashed border-gray-300"></div>
          {/* Divider */}
          <div className="border-t border-dashed mt-150 border-gray-300"></div>
        </div>
      </div>
    </div>
  )
}
