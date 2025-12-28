"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/app/context/auth-context"

export default function SignUp() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: true,
  })
  const [isLoading, setIsLoading] = useState(false)
  const { signup } = useAuth()
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.fullName || !formData.email || !formData.password) return

    setIsLoading(true)
    try {
      await signup(formData)
    } catch (error) {
      console.error("Signup failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg p-8 space-y-5 min-h-[900px] flex flex-col justify-start">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Create your</h1>
          <h2 className="text-3xl font-bold text-gray-900">PopX account</h2>
        </div>

        {/* Form */}
        <form className="space-y-5 flex-1" onSubmit={handleSubmit}>
          <div className="floating-label-wrapper">
            <label htmlFor="fullName" className="text-indigo-600">
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="floating-label-wrapper">
            <label htmlFor="phone" className="text-indigo-600">
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="floating-label-wrapper">
            <label htmlFor="email" className="text-indigo-600">
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="floating-label-wrapper">
            <label htmlFor="password" className="text-indigo-600">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="floating-label-wrapper">
            <label htmlFor="company" className="text-indigo-600">Company name</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Enter your company name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          {/* Agency Toggle */}
          <div className="space-y-3 pt-2">
            <p className="text-gray-900 font-medium text-sm">
              Are you an Agency?<span className="text-red-500">*</span>
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="agencyYes"
                  name="agencyRadio"
                  checked={formData.isAgency === true}
                  onChange={() => setFormData((prev) => ({ ...prev, isAgency: true }))}
                  className="w-5 h-5 cursor-pointer accent-indigo-600"
                />
                <label htmlFor="agencyYes" className="text-gray-900 font-medium cursor-pointer">
                  Yes
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="agencyNo"
                  name="agencyRadio"
                  checked={formData.isAgency === false}
                  onChange={() => setFormData((prev) => ({ ...prev, isAgency: false }))}
                  className="w-5 h-5 cursor-pointer accent-indigo-600"
                />
                <label htmlFor="agencyNo" className="text-gray-900 font-medium cursor-pointer">
                  No
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 bg-indigo-600 hover:bg-purple-700 text-white font-semibold rounded-lg mt-70 disabled:opacity-50"
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </Button>
        </form>
      </div>
    </div>
  )
}
