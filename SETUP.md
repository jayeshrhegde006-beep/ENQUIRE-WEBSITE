# Customer Inquiry Form - Setup Guide

This is a professional customer inquiry form with email and WhatsApp integration. Follow the steps below to configure it.

## Environment Variables Required

You need to add the following environment variables to your `.env.local` file:

### Email Configuration (Gmail)

1. **EMAIL_USER** - Your Gmail address
2. **EMAIL_PASSWORD** - Your Gmail app password (NOT your regular password)

### Getting Gmail App Password

1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Navigate to **Security** tab
3. Enable **2-Step Verification** (if not already enabled)
4. Under "App passwords", generate a password for "Mail" and "Windows Computer"
5. Copy the 16-character password and use it as `EMAIL_PASSWORD`

### WhatsApp Integration (Twilio)

1. **TWILIO_ACCOUNT_SID** - Your Twilio account SID
2. **TWILIO_AUTH_TOKEN** - Your Twilio auth token
3. **TWILIO_WHATSAPP_NUMBER** - Your Twilio WhatsApp number

### Getting Twilio Credentials

1. Sign up at [twilio.com](https://www.twilio.com)
2. Create a new project
3. Go to **Console > Account** to find your Account SID and Auth Token
4. Enable WhatsApp and get your WhatsApp-enabled phone number
5. Copy these credentials to your environment variables

## Installation

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Create `.env.local` file in the root directory:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password-here
TWILIO_ACCOUNT_SID=your-account-sid
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890
```

## Features

✅ **Professional Design** - Clean, minimal UI with a white card on soft gray background
✅ **Form Validation** - Real-time validation with inline error messages
✅ **Responsive** - Fully mobile-friendly design
✅ **Email Notifications** - Automatic email to jayesh.r.hegde006@gmail.com
✅ **WhatsApp Messaging** - Optional WhatsApp notifications to 9082343453
✅ **Confirmation Email** - Users receive a confirmation email after submission
✅ **Success Message** - Visual feedback after successful submission

## Form Fields

- **Full Name** (required)
- **Email Address** (required, validated)
- **Phone Number** (optional)
- **Company Name** (optional)
- **Subject / Inquiry Type** (required dropdown)
- **Message** (required, minimum 20 characters)
- **Preferred Contact Method** (Email or Phone/WhatsApp)

## Running the App

```bash
npm run dev
# or
pnpm dev
```

Visit `http://localhost:3000` to see the form.

## Form Submission Flow

1. User fills out the form
2. Frontend validates required fields
3. Form data is sent to `/api/inquiry` endpoint
4. Email notification sent to jayesh.r.hegde006@gmail.com
5. Confirmation email sent to user
6. If WhatsApp is selected, WhatsApp message sent to 9082343453
7. Success message displayed to user

## Customization

### Change Recipient Email
Edit `/app/api/inquiry/route.ts` and update:
```typescript
to: 'your-email@gmail.com', // Change this
```

### Change WhatsApp Number
The WhatsApp number (9082343453) is configured in the API route. Update it in:
```typescript
to: `whatsapp:+91${data.phone...}`, // Format here
```

### Styling
All styling is done with Tailwind CSS. Modify `/components/inquiry-form.tsx` to customize colors, spacing, and layout.

## Troubleshooting

### Emails not sending
- Verify EMAIL_USER and EMAIL_PASSWORD are correct
- Check Gmail app password (not regular password)
- Ensure 2-Step Verification is enabled
- Check email client spam folder

### WhatsApp messages not sending
- Verify Twilio credentials are correct
- Ensure WhatsApp is enabled on your Twilio account
- Check phone number format (should include country code)
- Ensure recipient has approved the WhatsApp template

### Form not submitting
- Check browser console for errors
- Verify environment variables are set
- Check network tab in developer tools
- Ensure API endpoint `/api/inquiry` is accessible

## Support

For issues with Twilio, visit [support.twilio.com](https://support.twilio.com)
For Gmail issues, visit [support.google.com](https://support.google.com)
