'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { AlertCircle, CheckCircle } from 'lucide-react'

interface FormData {
  fullName: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
  preferredContact: string
}

interface FormErrors {
  [key: string]: string
}

export default function InquiryForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    subject: 'General Inquiry',
    message: '',
    preferredContact: 'email',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters'
    }

    if (!formData.preferredContact) {
      newErrors.preferredContact = 'Please select a preferred contact method'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form')
      }

      setShowSuccess(true)
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        subject: 'General Inquiry',
        message: '',
        preferredContact: 'email',
      })

      // Hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000)
    } catch (error) {
      console.error('Form submission error:', error)
      setErrors({
        submit: 'Failed to submit form. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full max-w-2xl">
      {/* Success Message */}
      {showSuccess && (
        <div className="mb-6 flex items-start gap-3 rounded-lg bg-emerald-50 border border-emerald-200 p-4 animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-emerald-900">Success!</h3>
            <p className="text-sm text-emerald-700">
              Your inquiry has been submitted successfully. We'll get back to you soon.
            </p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {errors.submit && (
        <div className="mb-6 flex items-start gap-3 rounded-lg bg-red-50 border border-red-200 p-4">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-red-900">Error</h3>
            <p className="text-sm text-red-700">{errors.submit}</p>
          </div>
        </div>
      )}

      {/* Form Card */}
      <div className="bg-white rounded-xl shadow-lg p-8 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Get in Touch</h1>
          <p className="text-slate-600">We'd love to hear from you. Send us your inquiry and we'll respond as soon as possible.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div>
            <Label htmlFor="fullName" className="text-slate-700 font-medium">
              Full Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={handleChange}
              className={`mt-2 ${
                errors.fullName
                  ? 'border-red-500 focus-visible:ring-red-500'
                  : 'border-slate-200 focus-visible:ring-blue-500'
              }`}
            />
            {errors.fullName && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" className="text-slate-700 font-medium">
              Email Address <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              className={`mt-2 ${
                errors.email
                  ? 'border-red-500 focus-visible:ring-red-500'
                  : 'border-slate-200 focus-visible:ring-blue-500'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone and Company */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="phone" className="text-slate-700 font-medium">
                Phone Number <span className="text-slate-400 text-sm">(optional)</span>
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={handleChange}
                className="mt-2 border-slate-200 focus-visible:ring-blue-500"
              />
            </div>

            <div>
              <Label htmlFor="company" className="text-slate-700 font-medium">
                Company Name <span className="text-slate-400 text-sm">(optional)</span>
              </Label>
              <Input
                id="company"
                name="company"
                type="text"
                placeholder="Your Company"
                value={formData.company}
                onChange={handleChange}
                className="mt-2 border-slate-200 focus-visible:ring-blue-500"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <Label htmlFor="subject" className="text-slate-700 font-medium">
              Subject / Inquiry Type <span className="text-red-500">*</span>
            </Label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="mt-2 w-full px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="General Inquiry">General Inquiry</option>
              <option value="Support">Support</option>
              <option value="Sales">Sales</option>
              <option value="Partnership">Partnership</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <Label htmlFor="message" className="text-slate-700 font-medium">
              Message <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Please describe your inquiry in detail (minimum 20 characters)..."
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className={`mt-2 resize-none ${
                errors.message
                  ? 'border-red-500 focus-visible:ring-red-500'
                  : 'border-slate-200 focus-visible:ring-blue-500'
              }`}
            />
            <div className="mt-2 flex justify-between">
              <div>
                {errors.message && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.message}
                  </p>
                )}
              </div>
              <span className={`text-sm ${formData.message.length >= 20 ? 'text-emerald-600' : 'text-slate-400'}`}>
                {formData.message.length}/20 minimum
              </span>
            </div>
          </div>

          {/* Preferred Contact Method */}
          <div>
            <Label className="text-slate-700 font-medium mb-3 block">
              Preferred Contact Method <span className="text-red-500">*</span>
            </Label>
            <RadioGroup value={formData.preferredContact} onValueChange={(value) => {
              setFormData((prev) => ({
                ...prev,
                preferredContact: value,
              }))
              if (errors.preferredContact) {
                setErrors((prev) => ({
                  ...prev,
                  preferredContact: '',
                }))
              }
            }}>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors mb-2">
                <RadioGroupItem value="email" id="contact-email" />
                <Label htmlFor="contact-email" className="cursor-pointer flex-1 font-normal">
                  Email
                </Label>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                <RadioGroupItem value="phone" id="contact-phone" />
                <Label htmlFor="contact-phone" className="cursor-pointer flex-1 font-normal">
                  Phone / WhatsApp
                </Label>
              </div>
            </RadioGroup>
            {errors.preferredContact && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.preferredContact}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-6 text-base font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-all duration-200 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Sending...' : 'Send Inquiry'}
          </Button>
        </form>

        {/* Footer Note */}
        <p className="mt-6 text-center text-sm text-slate-500">
          We respect your privacy. Your information will only be used to respond to your inquiry.
        </p>
      </div>
    </div>
  )
}
