import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? character)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = String(body.name ?? '').trim()
    const phone = String(body.phone ?? '').trim()
    const email = String(body.email ?? '').trim()
    const service = String(body.service ?? '').trim()
    const message = String(body.message ?? '').trim()
    if (!name || !phone || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Please provide valid required fields' }, { status: 400 })
    const gmailUser = process.env.GMAIL_USER || 'greentagsolarenergy@gmail.com'
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD
    if (!gmailAppPassword) return NextResponse.json({ error: 'Gmail delivery is not configured yet' }, { status: 503 })
    const safe = { name: escapeHtml(name), phone: escapeHtml(phone), email: escapeHtml(email), service: escapeHtml(service), message: escapeHtml(message).replace(/\n/g, '<br />') }
    const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: gmailUser, pass: gmailAppPassword } })
    await transporter.sendMail({ from: gmailUser, to: gmailUser, replyTo: email, subject: `New solar enquiry from ${name}`, html: `<h2>New Green Tag Solar Energy enquiry</h2><p><strong>Name:</strong> ${safe.name}</p><p><strong>Phone:</strong> ${safe.phone}</p><p><strong>Email:</strong> ${safe.email}</p><p><strong>Service:</strong> ${safe.service}</p><p><strong>Message:</strong> ${safe.message}</p>` })
    await transporter.sendMail({ from: gmailUser, to: email, subject: 'We received your Green Tag Solar Energy enquiry', html: `<p>Hi ${safe.name},</p><p>Thank you for reaching out to Green Tag Solar Energy. We have received your enquiry and will be in touch soon.</p><p>For urgent questions, call 7387761292.</p><p>Green Tag Solar Energy<br />Clean energy. Green future. Better tomorrow.</p>` })
    return NextResponse.json({ ok: true })
  } catch { return NextResponse.json({ error: 'Unable to send enquiry' }, { status: 500 }) }
}
