"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Welcome() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg p-12 space-y-8 min-h-[900px] flex flex-col justify-end">
        {/* Header Section */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-900 text-left">Welcome to PopX</h1>
          <p className="text-gray-600 text-base leading-relaxed text-left">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <Link href="/signup" className="block">
            <Button className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white text-base font-semibold rounded-lg">
              Create Account
            </Button>
          </Link>
          <Link href="/login" className="block">
            <Button className="w-full h-12 bg-purple-200 hover:bg-purple-300 text-gray-900 text-base font-semibold rounded-lg border-0">
              Already Registered? Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
