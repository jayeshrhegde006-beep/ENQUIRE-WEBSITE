# Setup Checklist

Use this checklist to ensure everything is properly configured before deploying.

## Pre-Setup

- [ ] Decide if you want WhatsApp messaging (requires Twilio account)
- [ ] Have Gmail account ready
- [ ] Have Node.js 18+ installed
- [ ] Have a code editor ready (VS Code, etc.)

---

## Gmail Configuration (Required)

### Enable 2-Step Verification
- [ ] Go to [myaccount.google.com](https://myaccount.google.com)
- [ ] Click "Security" tab
- [ ] Click "2-Step Verification"
- [ ] Follow the steps to enable
- [ ] Verify "2-Step Verification is on" appears

### Generate App Password
- [ ] Return to Security tab
- [ ] Scroll to "App passwords"
- [ ] Select "Mail" from dropdown
- [ ] Select "Windows Computer" from dropdown
- [ ] Click "Generate"
- [ ] Copy the 16-character password

### Save Credentials
- [ ] Save your Gmail address
- [ ] Save your 16-char app password
- [ ] Keep these secure (don't share)

---

## Twilio Configuration (Optional for WhatsApp)

### Create Account
- [ ] Go to [twilio.com](https://www.twilio.com)
- [ ] Sign up for free account
- [ ] Verify email and phone
- [ ] Create a project

### Get Credentials
- [ ] Go to Twilio Console
- [ ] Find "Account SID" and copy it
- [ ] Find "Auth Token" and copy it
- [ ] Keep these secure

### Enable WhatsApp
- [ ] In Twilio Console, find "Messaging"
- [ ] Click "WhatsApp"
- [ ] Click "Try it out"
- [ ] Follow setup wizard
- [ ] Get your WhatsApp-enabled number
- [ ] Copy number in format: `whatsapp:+1234567890`

### Save Credentials
- [ ] Save Account SID
- [ ] Save Auth Token
- [ ] Save WhatsApp number
- [ ] Keep these secure

---

## Project Setup

### Clone/Open Project
- [ ] Open terminal/command prompt
- [ ] Navigate to project directory
- [ ] Open project in code editor

### Install Dependencies
- [ ] Run: `npm install` (or `pnpm install`)
- [ ] Wait for installation to complete
- [ ] No errors should appear
- [ ] Check `node_modules` folder created

### Create Environment File
- [ ] Create `.env.local` file in project root
- [ ] Copy content from `.env.example`
- [ ] Fill in your Gmail credentials:
  - [ ] EMAIL_USER = your email
  - [ ] EMAIL_PASSWORD = your 16-char password
- [ ] (Optional) Fill in Twilio credentials:
  - [ ] TWILIO_ACCOUNT_SID
  - [ ] TWILIO_AUTH_TOKEN
  - [ ] TWILIO_WHATSAPP_NUMBER

### Save Environment File
- [ ] Save `.env.local`
- [ ] **Do NOT commit this to Git**
- [ ] **Do NOT share these credentials**

---

## Testing Locally

### Start Dev Server
- [ ] Run: `npm run dev` (or `pnpm dev`)
- [ ] Wait for "Ready in X seconds" message
- [ ] Server running at http://localhost:3000

### Test Form (No Submit)
- [ ] Open http://localhost:3000
- [ ] Form appears on page
- [ ] Form looks professional
- [ ] All fields are visible
- [ ] All inputs are interactive

### Test Validation
- [ ] Click "Send Inquiry" without filling form
- [ ] See error messages on required fields
- [ ] Error messages are red
- [ ] Click each field → See error clear
- [ ] Enter invalid email → See email error
- [ ] Enter < 20 chars message → See length error

### Test Form Submission (Email)
- [ ] Fill in all required fields correctly
- [ ] Enter a message > 20 characters
- [ ] Click "Send Inquiry"
- [ ] See "Sending..." on button
- [ ] Wait for submission (1-2 seconds)
- [ ] See green success banner
- [ ] Form clears after success
- [ ] Check your email inbox for notification

### Verify Email Notification
- [ ] Check email inbox (jayesh.r.hegde006@gmail.com)
- [ ] Find email with subject "New Inquiry: [Subject]"
- [ ] Email contains all form details
- [ ] Email is properly formatted (HTML)
- [ ] Reply-to shows user's email

### Verify Confirmation Email
- [ ] Check email sent to test email address
- [ ] Should be confirmation message
- [ ] Should thank user for inquiry
- [ ] Should mention response time

---

## Deployment (Vercel Recommended)

### Push to GitHub
- [ ] Create GitHub account if needed
- [ ] Create new repository
- [ ] Push project to GitHub
- [ ] Do NOT commit `.env.local`
- [ ] `.gitignore` should list `.env.local`

### Connect to Vercel
- [ ] Go to [vercel.com](https://vercel.com)
- [ ] Sign up with GitHub account
- [ ] Click "New Project"
- [ ] Import your GitHub repository
- [ ] Select the repository

### Add Environment Variables
- [ ] In Vercel dashboard, go to Settings
- [ ] Find "Environment Variables"
- [ ] Add each variable:
  - [ ] EMAIL_USER = your email
  - [ ] EMAIL_PASSWORD = your app password
  - [ ] TWILIO_ACCOUNT_SID (if using WhatsApp)
  - [ ] TWILIO_AUTH_TOKEN (if using WhatsApp)
  - [ ] TWILIO_WHATSAPP_NUMBER (if using WhatsApp)
- [ ] Save all variables
- [ ] **Do NOT paste them in code**

### Deploy
- [ ] Click "Deploy" button
- [ ] Wait for deployment (1-5 minutes)
- [ ] See "Production" status when complete
- [ ] Visit your live URL
- [ ] Test form on live site

### Test Live Form
- [ ] Open live URL (Vercel project link)
- [ ] Test validation same as local
- [ ] Submit test form
- [ ] Verify email notification received
- [ ] Verify confirmation email received

---

## Post-Deployment

### Monitor
- [ ] Set up email notifications
- [ ] Check inbox regularly for inquiries
- [ ] Respond to inquiries within 24-48 hours
- [ ] Track form submission success rate

### Maintenance
- [ ] Monitor Twilio usage (if using WhatsApp)
- [ ] Monitor Gmail account security
- [ ] Keep dependencies updated occasionally
- [ ] Review error logs if any issues

### Optional Improvements
- [ ] Add custom domain to Vercel
- [ ] Set up email forwarding
- [ ] Add custom branding
- [ ] Create admin dashboard
- [ ] Add database for storage

---

## Troubleshooting Checklist

### Form not loading
- [ ] Check console for JavaScript errors
- [ ] Verify dev server is running
- [ ] Refresh page
- [ ] Clear browser cache
- [ ] Try different browser

### Form not submitting
- [ ] Check browser console for errors
- [ ] Verify `.env.local` file exists
- [ ] Restart dev server after env changes
- [ ] Check network tab for API errors
- [ ] Verify API endpoint exists

### Emails not received
- [ ] Check spam/junk folder
- [ ] Verify EMAIL_USER is correct
- [ ] Verify EMAIL_PASSWORD is app password (not regular password)
- [ ] Verify 2-Step Verification is enabled
- [ ] Check Gmail account isn't locked
- [ ] Try with different email address

### WhatsApp not working
- [ ] Verify Twilio account is active
- [ ] Verify credentials are correct
- [ ] Check Twilio console for errors
- [ ] Verify WhatsApp is enabled
- [ ] Verify phone number format

### Deployment issues
- [ ] Check Vercel build logs
- [ ] Verify environment variables set
- [ ] Check GitHub repository is public
- [ ] Verify no `.env.local` committed
- [ ] Try redeploying

---

## Final Verification

Before going live, verify:

- [ ] Form validation works
- [ ] Form submission successful
- [ ] Admin email notifications received
- [ ] User confirmation emails received
- [ ] WhatsApp messages working (if enabled)
- [ ] Success message appears
- [ ] Error handling works
- [ ] Mobile responsive
- [ ] All links work
- [ ] No console errors
- [ ] No security warnings
- [ ] Deployed URL is accessible

---

## Ready to Go! 🎉

If all checkboxes are checked, your form is ready for production use!

**Need help?** See:
- README.md for overview
- QUICK_START.md for 30-second setup
- SETUP.md for detailed configuration
- IMPLEMENTATION.md for technical details
- ARCHITECTURE.md for system design

Good luck! 🚀
