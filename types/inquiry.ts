export interface InquiryFormData {
  fullName: string
  email: string
  phone: string
  company: string
  subject: 'General Inquiry' | 'Support' | 'Sales' | 'Partnership' | 'Other'
  message: string
  preferredContact: 'email' | 'phone'
}

export interface ApiResponse {
  message?: string
  error?: string
  emailSent?: boolean
}

export interface FormValidationError {
  [key: string]: string
}
