'use client'

import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send, Paperclip, CheckCircle2, AlertCircle, Loader2, X } from 'lucide-react'
import type { FormStatus } from '@/lib/types'

const schema = z.object({
  name:    z.string().min(2, 'Введите имя (минимум 2 символа)'),
  contact: z.string().min(5, 'Введите телефон или email'),
  message: z.string().min(10, 'Опишите задачу подробнее (минимум 10 символов)'),
})

type FormData = z.infer<typeof schema>

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [fileName, setFileName] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setStatus('submitting')
    try {
      const fd = new FormData()
      fd.append('name', data.name)
      fd.append('contact', data.contact)
      fd.append('message', data.message)
      if (fileRef.current?.files?.[0]) {
        fd.append('file', fileRef.current.files[0])
      }

      const res = await fetch('/api/contact', { method: 'POST', body: fd })
      if (!res.ok) throw new Error('Server error')
      setStatus('success')
      reset()
      setFileName(null)
    } catch {
      setStatus('error')
    }
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-btn border px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 bg-surface-0 outline-none transition-colors focus:ring-2 focus:ring-brand-accent/30 focus:border-brand-accent ${
      hasError ? 'border-red-400' : 'border-surface-200 hover:border-brand-100'
    }`

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Name */}
      <div>
        <input {...register('name')} placeholder="Ваше имя *" className={inputClass(!!errors.name)} />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
      </div>

      {/* Contact */}
      <div>
        <input
          {...register('contact')}
          placeholder="Телефон или email *"
          className={inputClass(!!errors.contact)}
        />
        {errors.contact && <p className="mt-1 text-xs text-red-500">{errors.contact.message}</p>}
      </div>

      {/* Message */}
      <div>
        <textarea
          {...register('message')}
          placeholder="Опишите вашу задачу *"
          rows={4}
          className={`${inputClass(!!errors.message)} resize-none`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
      </div>

      {/* File upload */}
      <div>
        <input
          ref={fileRef}
          type="file"
          accept=".stl,.obj,.step,.3mf,.jpg,.jpeg,.png,.pdf"
          className="hidden"
          onChange={e => setFileName(e.target.files?.[0]?.name ?? null)}
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="flex items-center gap-2 w-full rounded-btn border border-dashed border-surface-200 hover:border-brand-accent px-4 py-3 text-sm text-ink-400 cursor-pointer transition-colors hover:text-brand-primary hover:bg-brand-50"
        >
          <Paperclip size={16} />
          {fileName ? (
            <span className="flex-1 text-ink-700 truncate">{fileName}</span>
          ) : (
            <span>Прикрепить файл (.stl, .obj, .step, .3mf…)</span>
          )}
          {fileName && (
            <button
              type="button"
              onClick={e => { e.preventDefault(); setFileName(null); if (fileRef.current) fileRef.current.value = '' }}
              className="ml-auto text-ink-400 hover:text-red-500"
            >
              <X size={14} />
            </button>
          )}
        </label>
        <p className="mt-1 text-xs text-ink-400">Максимальный размер файла: 20 МБ</p>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary w-full justify-center py-3.5 disabled:opacity-70"
      >
        {status === 'submitting' ? (
          <><Loader2 size={18} className="animate-spin" /> Отправляем…</>
        ) : (
          <><Send size={18} /> Отправить заявку</>
        )}
      </button>

      {/* Status messages */}
      {status === 'success' && (
        <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 rounded-btn px-4 py-3">
          <CheckCircle2 size={18} className="flex-shrink-0" />
          Заявка отправлена! Мы свяжемся с вами в течение 2 часов.
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-btn px-4 py-3">
          <AlertCircle size={18} className="flex-shrink-0" />
          Ошибка отправки. Напишите нам на почту или позвоните.
        </div>
      )}
    </form>
  )
}
