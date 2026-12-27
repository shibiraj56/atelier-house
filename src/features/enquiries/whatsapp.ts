import type { Product, PublicSettings } from '@/features/catalog/types'
import { formatPrice } from '@/lib/format'

export type EnquiryLanguage = 'en' | 'ta'

export function normalizeWhatsAppNumber(value: string | undefined) {
  const digits = (value ?? '').replace(/\D/g, '')
  if (digits.length < 8 || digits.length > 15) return null
  return digits
}

export function validateWhatsAppNumber(value: string | undefined) {
  if (!value?.trim()) return null
  return normalizeWhatsAppNumber(value)
    ? null
    : 'Enter a valid international WhatsApp number with country code.'
}

function publicProductUrl(product: Product) {
  const siteUrl = import.meta.env.VITE_SITE_URL?.trim() ?? ''
  if (!siteUrl || /localhost|127\.0\.0\.1/i.test(siteUrl)) return ''
  return `${siteUrl.replace(/\/$/, '')}/product/${product.slug}`
}

export function productEnquiryMessage(
  product: Product,
  settings: PublicSettings | null,
  language: EnquiryLanguage,
  customerMessage = '',
) {
  const isTamil = language === 'ta'
  const price =
    product.priceVisibility === 'request_quote'
      ? isTamil
        ? 'விலை அறிய விசாரிக்கவும்'
        : 'Price available on request'
      : formatPrice(product.discountPrice ?? product.price)
  const lines = isTamil
    ? [
        'வணக்கம், இந்த பொருள் குறித்து விசாரிக்க விரும்புகிறேன்.',
        `பொருள்: ${product.name}`,
        `SKU: ${product.sku}`,
        `வகை: ${product.categoryName}`,
        `விலை: ${price}`,
        `பொருள் / மரம்: ${product.material}`,
        `நிறம்: ${product.colour}`,
      ]
    : [
        'Hello, I would like to enquire about this piece.',
        `Product: ${product.name}`,
        `SKU: ${product.sku}`,
        `Category: ${product.categoryName}`,
        `Price: ${price}`,
        `Material: ${product.material}`,
        `Colour: ${product.colour}`,
      ]
  if (product.customizable)
    lines.push(isTamil ? 'தனிப்பயனாக்கம்: கிடைக்கும்' : 'Customization: Available')
  const url = publicProductUrl(product)
  if (url) lines.push(`${isTamil ? 'இணைப்பு' : 'Product link'}: ${url}`)
  else lines.push(`${isTamil ? 'பொருள் அடையாளம்' : 'Local product reference'}: ${product.slug}`)
  lines.push(
    `${isTamil ? 'செய்தி' : 'My enquiry'}: ${customerMessage.trim() || (isTamil ? 'மேலும் தகவல் தெரிவிக்கவும்.' : 'Please share more details.')}`,
  )
  if (settings?.defaultEnquiryMessage) lines.push(settings.defaultEnquiryMessage)
  return lines.join('\n')
}

export function generalEnquiryMessage(
  settings: PublicSettings | null,
  language: EnquiryLanguage,
  message: string,
) {
  const opening =
    language === 'ta'
      ? 'வணக்கம், Atelier House குறித்து விசாரிக்க விரும்புகிறேன்.'
      : 'Hello, I would like to make an enquiry with Atelier House.'
  return [opening, message.trim(), settings?.defaultEnquiryMessage ?? '']
    .filter(Boolean)
    .join('\n\n')
}

export function whatsappUrl(number: string | undefined, message: string) {
  const normalized = normalizeWhatsAppNumber(number)
  return normalized ? `https://wa.me/${normalized}?text=${encodeURIComponent(message)}` : null
}

export function safeExternalUrl(value: string | undefined) {
  if (!value?.trim()) return null
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) ? url.toString() : null
  } catch {
    return null
  }
}
