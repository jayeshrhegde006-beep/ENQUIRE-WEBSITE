# Quick Start Guide

## 30-Second Setup

### Step 1: Get Credentials

**Gmail:**
1. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Select "Mail" and "Windows Computer"
3. Copy the 16-character password

**Twilio (optional for WhatsApp):**
1. Sign up at [twilio.com](https://twilio.com)
2. Get Account SID and Auth Token from dashboard
3. Enable WhatsApp and get your number

### Step 2: Set Environment Variables

Create `.env.local` in your project root:

```
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890
```

### Step 3: Install & Run

```bash
npm install
npm run dev
```

### Step 4: Test

Open http://localhost:3000 and submit a test form!

---

## Form Features at a Glance

| Feature | Status |
|---------|--------|
| Professional Design | ✅ |
| Mobile Responsive | ✅ |
| Form Validation | ✅ |
| Email Notifications | ✅ |
| WhatsApp Messages | ✅ |
| User Confirmation | ✅ |
| Error Handling | ✅ |
| Accessibility | ✅ |

---

## Field Reference

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Full Name | Text | Yes | - |
| Email | Email | Yes | Validated |
| Phone | Tel | No | Optional |
| Company | Text | No | Optional |
| Subject | Dropdown | Yes | 5 options |
| Message | Textarea | Yes | Min 20 chars |
| Contact Method | Radio | Yes | Email or Phone |

---

## Email Recipients

- **Admin Email:** jayesh.r.hegde006@gmail.com
- **WhatsApp:** 9082343453
- **User Confirmation:** Sent to their email

---

## Troubleshooting

**"Failed to submit form"**
- Check environment variables are set
- Verify Gmail app password (not regular password)
- Check network connection

**"Email not received"**
- Check spam folder
- Verify EMAIL_USER is correct
- Ensure 2-Step Verification is enabled

**"WhatsApp not working"**
- Verify Twilio credentials
- Check phone number format includes country code
- Ensure WhatsApp is enabled on Twilio account

---

## File Locations

```
/app/page.tsx                      ← Main page
/app/api/inquiry/route.ts         ← Backend API
/components/inquiry-form.tsx      ← Form component
/types/inquiry.ts                 ← TypeScript types
/.env.local                       ← Environment variables (create this)
/SETUP.md                         ← Detailed setup guide
/IMPLEMENTATION.md                ← Technical details
```

---

## Deploy to Vercel

```bash
git push origin main
# Then add environment variables in Vercel dashboard
# Form will be live in minutes!
```

---

## Need Help?

- **Gmail Issues:** [support.google.com](https://support.google.com)
- **Twilio Issues:** [support.twilio.com](https://support.twilio.com)
- **Next.js Issues:** [nextjs.org/docs](https://nextjs.org/docs)

Done! 🎉 Your professional inquiry form is ready!
