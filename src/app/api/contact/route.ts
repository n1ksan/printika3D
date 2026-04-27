import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { z } from 'zod'

const schema = z.object({
  name:    z.string().min(2),
  contact: z.string().min(5),
  message: z.string().min(10),
})

export async function POST(req: Request) {
  try {
    const formData = await req.formData()

    const name    = formData.get('name')    as string
    const contact = formData.get('contact') as string
    const message = formData.get('message') as string
    const file    = formData.get('file') as File | null

    const parsed = schema.safeParse({ name, contact, message })
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed' }, { status: 400 })
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_RECIPIENT } = process.env

    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
      console.error('SMTP не настроен — письмо не отправлено')
      return NextResponse.json({ ok: true, warn: 'smtp_not_configured' })
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })

    const attachments: Array<{ filename: string; content: Buffer }> = []
    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer())
      attachments.push({ filename: file.name, content: buffer })
    }

    await transporter.sendMail({
      from:    SMTP_USER,
      to:      CONTACT_RECIPIENT ?? SMTP_USER,
      subject: `Новый заказ от ${name}`,
      html: `
        <h2>Новая заявка с сайта Printika 3D</h2>
        <p><b>Имя:</b> ${name}</p>
        <p><b>Контакт:</b> ${contact}</p>
        <p><b>Сообщение:</b><br>${message.replace(/\n/g, '<br>')}</p>
      `,
      attachments,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
