import { zodResolver } from '@hookform/resolvers/zod'
import { Copy, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Breadcrumbs } from '@/components/shared/breadcrumbs'
import { brand } from '@/config/brand'
import { useCatalogue } from '@/features/catalog/use-catalogue'
import { generalEnquiryMessage, safeExternalUrl, whatsappUrl } from '@/features/enquiries/whatsapp'
import { useLanguage } from '@/features/localization/language-context'

const enquirySchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Please add a little more detail'),
})
type Enquiry = z.infer<typeof enquirySchema>

export function ContactPage() {
  const { language } = useLanguage()
  const settingsResult = useCatalogue('contact-settings', (repo) => repo.getPublicSettings())
  const settings = settingsResult.data
  const [preview, setPreview] = useState<Enquiry | null>(null)
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Enquiry>({ resolver: zodResolver(enquirySchema) })
  const submit = (data: Enquiry) => {
    setPreview(data)
    setMessage(generalEnquiryMessage(settings ?? null, language, data.message))
    setCopied(false)
  }
  const link = whatsappUrl(
    settings?.whatsappAvailable ? settings.whatsappNumber : undefined,
    message,
  )
  const copy = async () => {
    await navigator.clipboard?.writeText(message)
    setCopied(true)
  }
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
      <div className="grid gap-16 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="eyebrow">Come say hello</p>
          <h1 className="mt-4 font-display text-7xl leading-[.85] text-walnut">
            Begin a conversation.
          </h1>
          <p className="mt-7 max-w-sm text-base leading-7 text-charcoal/65">
            Tell us what you are looking for. This demo previews your message locally and does not
            transmit or store it.
          </p>
          <dl className="mt-12 space-y-6 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[.14em] text-bronze">Email</dt>
              <dd className="mt-2 text-charcoal/70">{settings?.email || brand.contact.email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[.14em] text-bronze">Address</dt>
              <dd className="mt-2 text-charcoal/70">
                {settings?.address || brand.contact.address}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[.14em] text-bronze">Hours</dt>
              <dd className="mt-2 text-charcoal/70">
                {settings?.openingHours || brand.contact.hours}
              </dd>
            </div>
            {settings?.phone && (
              <div>
                <dt className="text-xs uppercase tracking-[.14em] text-bronze">Telephone</dt>
                <dd className="mt-2">
                  <a href={`tel:${settings.phone}`}>{settings.phone}</a>
                </dd>
              </div>
            )}
            {safeExternalUrl(settings?.googleMapsUrl) && (
              <a
                className="inline-flex items-center gap-2 text-walnut underline"
                href={safeExternalUrl(settings?.googleMapsUrl) ?? undefined}
                target="_blank"
                rel="noreferrer"
              >
                Directions <ExternalLink size={14} />
              </a>
            )}
          </dl>
        </div>
        <div className="bg-beige/25 p-6 md:p-10">
          <form onSubmit={handleSubmit(submit)} noValidate>
            <div className="grid gap-6 md:grid-cols-2">
              <label className="field-label">
                Name
                <input {...register('name')} className="field-input" autoComplete="name" />
                {errors.name && <span className="field-error">{errors.name.message}</span>}
              </label>
              <label className="field-label">
                Email
                <input
                  {...register('email')}
                  className="field-input"
                  type="email"
                  autoComplete="email"
                />
                {errors.email && <span className="field-error">{errors.email.message}</span>}
              </label>
            </div>
            <label className="field-label mt-6">
              How can we help?
              <textarea {...register('message')} className="field-input min-h-40 resize-y" />
              {errors.message && <span className="field-error">{errors.message.message}</span>}
            </label>
            <button className="mt-7 bg-walnut px-6 py-4 text-xs uppercase tracking-[.16em] text-white hover:bg-charcoal">
              Preview enquiry
            </button>
            <p className="mt-4 text-xs leading-5 text-charcoal/50">
              Demo only. Nothing is sent, saved or shared.
            </p>
          </form>
          {preview && (
            <div className="mt-8 border border-bronze/50 bg-ivory p-5" role="status">
              <p className="eyebrow">Local preview</p>
              <p className="mt-3 text-sm leading-6 text-charcoal/70">
                Thank you, {preview.name}. Your enquiry is ready for review in this browser only.
              </p>
              <label className="field-label mt-5">
                Message preview
                <textarea
                  className="field-input min-h-36"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex items-center gap-2 border border-walnut px-4 py-3 text-xs uppercase tracking-[.12em]"
                >
                  <Copy size={15} /> {copied ? 'Copied' : 'Copy enquiry'}
                </button>
                {link ? (
                  <a
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-walnut px-4 py-3 text-xs uppercase tracking-[.12em] text-white"
                  >
                    WhatsApp enquiry <ExternalLink size={15} />
                  </a>
                ) : (
                  <p className="max-w-sm text-xs leading-5 text-charcoal/60">
                    WhatsApp is not configured for this demo. You can still copy the prepared
                    enquiry message.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
