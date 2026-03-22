import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Configuration for email service
const getEmailTransporter = () => {
  // Using Gmail SMTP (you can replace with your email service)
  // Note: For production, use environment variables for credentials
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  })
}

interface InquiryData {
  fullName: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
  preferredContact: string
}

export async function POST(request: NextRequest) {
  try {
    const body: InquiryData = await request.json()

    // Validate required fields
    if (!body.fullName || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate message length
    if (body.message.length < 20) {
      return NextResponse.json(
        { error: 'Message must be at least 20 characters' },
        { status: 400 }
      )
    }

    // Send email notification to your email
    const emailSent = await sendEmailNotification(body)

    // Send WhatsApp message if preferred contact is phone
    if (body.preferredContact === 'phone') {
      await sendWhatsAppMessage(body)
    }

    // Send confirmation email to user
    await sendConfirmationEmail(body.email, body.fullName)

    return NextResponse.json(
      { 
        message: 'Inquiry submitted successfully',
        emailSent,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Inquiry submission error:', error)
    return NextResponse.json(
      { error: 'Failed to process inquiry' },
      { status: 500 }
    )
  }
}

async function sendEmailNotification(data: InquiryData): Promise<boolean> {
  try {
    const transporter = getEmailTransporter()

    const emailContent = `
      <h2>New Customer Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone || 'Not provided')}</p>
      <p><strong>Company:</strong> ${escapeHtml(data.company || 'Not provided')}</p>
      <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <p><strong>Preferred Contact:</strong> ${data.preferredContact === 'phone' ? 'Phone/WhatsApp' : 'Email'}</p>
      <hr />
      <h3>Message:</h3>
      <p>${escapeHtml(data.message).replace(/\n/g, '<br>')}</p>
    `

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'jayesh.r.hegde006@gmail.com',
      subject: `New Inquiry: ${data.subject}`,
      html: emailContent,
      replyTo: data.email,
    })

    return true
  } catch (error) {
    console.error('Email sending error:', error)
    return false
  }
}

async function sendConfirmationEmail(
  recipientEmail: string,
  recipientName: string
): Promise<void> {
  try {
    const transporter = getEmailTransporter()

    const emailContent = `
      <h2>Thank you for your inquiry!</h2>
      <p>Hi ${escapeHtml(recipientName)},</p>
      <p>We have received your inquiry and will get back to you as soon as possible.</p>
      <p>Our team typically responds within 24-48 business hours.</p>
      <hr />
      <p>Best regards,<br />Our Support Team</p>
    `

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipientEmail,
      subject: 'We received your inquiry',
      html: emailContent,
    })
  } catch (error) {
    console.error('Confirmation email error:', error)
  }
}

async function sendWhatsAppMessage(data: InquiryData): Promise<void> {
  try {
    // Using Twilio for WhatsApp
    const twilio = require('twilio')
    const client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    )

    const message = `Hello ${data.fullName},\n\nWe received your inquiry: "${data.subject}"\n\nOur team will contact you soon. Thank you!`

    await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER, // Twilio WhatsApp number
      to: `whatsapp:+91${data.phone.replace(/\D/g, '').slice(-10)}`, // Format Indian phone number
      body: message,
    })
  } catch (error) {
    console.error('WhatsApp message error:', error)
    // Don't throw - email notification is primary
  }
}

function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  }
  return text.replace(/[&<>"']/g, (m) => map[m])
}
