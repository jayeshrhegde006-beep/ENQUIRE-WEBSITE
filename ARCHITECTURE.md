# Customer Inquiry Form - Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │            INQUIRY FORM (React Component)               │   │
│  ├──────────────────────────────────────────────────────────┤   │
│  │  • Text Inputs (Name, Email, Phone, Company)            │   │
│  │  • Dropdown (Subject/Inquiry Type)                       │   │
│  │  • Textarea (Message)                                    │   │
│  │  • Radio Buttons (Contact Method)                        │   │
│  │  • Real-time Validation                                 │   │
│  │  • Error Messages                                        │   │
│  │  • Success Banner                                        │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           │                                       │
│                    Fetch JSON (POST)                             │
│                           │                                       │
│                           ▼                                       │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │
┌─────────────────────────────────────────────────────────────────┐
│                    NEXT.JS SERVER                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │            API ROUTE: /api/inquiry                       │   │
│  ├──────────────────────────────────────────────────────────┤   │
│  │  1. Validate Request Data                                │   │
│  │     ├─ Check required fields                             │   │
│  │     ├─ Validate email format                             │   │
│  │     └─ Verify message length (20+ chars)                 │   │
│  │                                                           │   │
│  │  2. Send Email Notification                              │   │
│  │     ├─ To: jayesh.r.hegde006@gmail.com                   │   │
│  │     ├─ Using: Nodemailer + Gmail SMTP                    │   │
│  │     └─ Content: Full inquiry details (HTML)              │   │
│  │                                                           │   │
│  │  3. Send User Confirmation Email                         │   │
│  │     ├─ To: User's email address                          │   │
│  │     ├─ Using: Nodemailer + Gmail SMTP                    │   │
│  │     └─ Content: Thank you message                        │   │
│  │                                                           │   │
│  │  4. Send WhatsApp Message (if phone selected)            │   │
│  │     ├─ To: 9082343453                                    │   │
│  │     ├─ Using: Twilio WhatsApp API                        │   │
│  │     └─ Content: Brief inquiry confirmation               │   │
│  │                                                           │   │
│  │  5. Return Success Response                              │   │
│  │     └─ JSON: { message: "...", emailSent: true }         │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           │                                       │
└─────────────────────────────────────────────────────────────────┘
                            │
                    ┌───────┴───────┐
                    │               │
                    ▼               ▼
         ┌──────────────────┐  ┌──────────────────┐
         │  GMAIL SMTP      │  │  TWILIO API      │
         │  (Nodemailer)    │  │  (WhatsApp)      │
         │                  │  │                  │
         │ Sends 2 emails:  │  │ Sends WhatsApp   │
         │ • To Admin       │  │ message to user  │
         │ • To User        │  │ number           │
         └──────────────────┘  └──────────────────┘
                    │               │
                    ▼               ▼
         ┌──────────────────┐  ┌──────────────────┐
         │  EMAIL INBOX     │  │   WHATSAPP       │
         │  jayesh...       │  │   Phone         │
         │  @gmail.com      │  │   (9082343453)   │
         └──────────────────┘  └──────────────────┘
```

## Data Flow

### Form Submission Flow

```
1. USER FILLS FORM
   └─ Enter: Full Name, Email, Phone, Company, Subject, Message
   └─ Select: Subject Dropdown, Contact Method Radio
   └─ Click: Send Inquiry Button

2. FRONTEND VALIDATION
   └─ Check required fields not empty
   └─ Validate email format
   └─ Verify message >= 20 characters
   └─ If validation fails → Show error messages, Stop
   └─ If validation passes → Continue

3. SEND TO API
   └─ POST /api/inquiry
   └─ Body: JSON with all form data
   └─ Headers: Content-Type: application/json

4. BACKEND PROCESSING
   └─ Receive request
   └─ Server-side validation (second pass)
   └─ Prepare email content (HTML formatted)
   └─ Send to admin email
   └─ Send confirmation to user
   └─ If phone selected: Send WhatsApp message
   └─ Return success response

5. FRONTEND RESPONSE HANDLING
   └─ Success → Show success banner
   └─ Success → Reset form fields
   └─ Success → Auto-hide banner after 5 seconds
   └─ Error → Show error message
   └─ Error → Keep form data intact
```

## Component Structure

```
app/
├── page.tsx                    (Landing page with centered form)
│   └── InquiryForm (component)
│
├── api/
│   └── inquiry/
│       └── route.ts           (POST endpoint)
│           ├── sendEmailNotification()
│           ├── sendConfirmationEmail()
│           ├── sendWhatsAppMessage()
│           └── escapeHtml()
│
└── layout.tsx                 (Root layout with metadata)

components/
├── inquiry-form.tsx           (React component)
│   ├── Form state (formData, errors, isSubmitting)
│   ├── Validation (validateForm)
│   ├── Event handlers
│   │   ├── handleChange
│   │   └── handleSubmit
│   │
│   ├── JSX elements
│   │   ├── Success banner
│   │   ├── Error alert
│   │   ├── Form card
│   │   │   ├── Title
│   │   │   ├── Full Name input
│   │   │   ├── Email input
│   │   │   ├── Phone input
│   │   │   ├── Company input
│   │   │   ├── Subject dropdown
│   │   │   ├── Message textarea
│   │   │   ├── Contact method radio
│   │   │   └── Submit button
│   │   └── Footer text
│   │
│   └── UI Components (shadcn/ui)
│       ├── Button
│       ├── Input
│       ├── Textarea
│       ├── Label
│       ├── RadioGroup
│       └── Icons (AlertCircle, CheckCircle)
│
└── ui/                        (UI component library)
    ├── button.tsx
    ├── input.tsx
    ├── textarea.tsx
    ├── label.tsx
    └── radio-group.tsx

types/
└── inquiry.ts                 (TypeScript interfaces)
    ├── InquiryFormData
    ├── ApiResponse
    └── FormValidationError
```

## Technology Stack

```
Frontend:
  React 19.2              - UI library
  TypeScript 5.7          - Type safety
  Next.js 16.2            - Framework & routing
  Tailwind CSS 4.2        - Styling
  Radix UI                - Accessible components
  shadcn/ui               - Component library
  Lucide React            - Icons

Backend:
  Next.js API Routes      - Serverless functions
  Node.js                 - Runtime
  Nodemailer 6.9          - Email sending
  Twilio 4.0              - WhatsApp API

Services:
  Gmail SMTP              - Email delivery
  Twilio API              - WhatsApp messaging
  Vercel                  - Hosting & deployment
```

## Environment Variables

```
EMAIL_USER               → Gmail address for sending emails
EMAIL_PASSWORD           → Gmail app password (16 chars)
TWILIO_ACCOUNT_SID       → Twilio account identifier
TWILIO_AUTH_TOKEN        → Twilio authentication token
TWILIO_WHATSAPP_NUMBER   → Twilio WhatsApp-enabled number
```

## Error Handling Strategy

```
Frontend:
  ├─ Validation errors → Show inline error messages
  ├─ Network errors → Show "Failed to submit" message
  ├─ API errors → Show generic error message
  └─ Always keep form data so user can retry

Backend:
  ├─ Validation errors → Return 400 with error message
  ├─ Email failures → Log but don't fail request
  ├─ WhatsApp failures → Log but don't fail request
  ├─ Unexpected errors → Return 500 with error message
  └─ Always validate on server (don't trust client)
```

## Security Measures

```
Frontend:
  ├─ Client-side validation for UX
  ├─ No sensitive data in client code
  ├─ Secure event handling
  └─ XSS prevention through React

Backend:
  ├─ Server-side validation (always!)
  ├─ HTML escaping in emails
  ├─ Environment variables for credentials
  ├─ No logging of sensitive data
  ├─ CORS/CSRF protection (Next.js built-in)
  └─ Rate limiting recommended

Data:
  ├─ No database (stateless)
  ├─ No data persistence
  ├─ Real-time processing
  └─ Safe deletion after email sent
```

## Performance Optimization

```
Frontend:
  ├─ Code splitting (Next.js automatic)
  ├─ Lazy loading of components
  ├─ Optimized images
  ├─ CSS tree-shaking (Tailwind)
  └─ Minimal bundle size (~15KB gzipped)

Backend:
  ├─ Serverless functions (no cold starts usually)
  ├─ Async email/WhatsApp sending
  ├─ No heavy computations
  ├─ Direct API calls to services
  └─ ~100-500ms response time

## Deployment

```
Vercel (Recommended):
  ├─ Git integration
  ├─ Automatic deployments
  ├─ Environment variables in dashboard
  ├─ Built-in monitoring
  ├─ Free tier available
  └─ Global CDN

Self-hosted:
  ├─ Any Node.js hosting
  ├─ Environment variables in .env
  ├─ npm run build && npm run start
  └─ Configure reverse proxy (nginx)
```

## Monitoring & Logging

```
Recommended:
  ├─ Email delivery confirmation (Gmail)
  ├─ Twilio delivery reports
  ├─ Server error logs (Vercel)
  ├─ API response times
  └─ Form submission metrics

Considerations:
  ├─ Privacy: Don't log sensitive data
  ├─ Compliance: GDPR/privacy laws
  ├─ Retention: Delete old inquiries
  └─ Analytics: Track submission success rate
```

This architecture ensures a secure, performant, and maintainable customer inquiry system.
