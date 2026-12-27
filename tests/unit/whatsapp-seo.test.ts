import { describe, expect, it } from 'vitest'
import { products } from '@/features/catalog/data'
import {
  productEnquiryMessage,
  safeExternalUrl,
  validateWhatsAppNumber,
  whatsappUrl,
} from '@/features/enquiries/whatsapp'

describe('offline enquiry safeguards', () => {
  it('normalizes valid international WhatsApp numbers and rejects invalid values', () => {
    expect(validateWhatsAppNumber('+91 98765 43210')).toBeNull()
    expect(validateWhatsAppNumber('123')).toContain('valid international')
    expect(whatsappUrl('+91 98765 43210', 'வணக்கம்')).toContain('text=%E0')
  })

  it('protects request-quote pricing and localhost links', () => {
    const product = { ...products[0], priceVisibility: 'request_quote' as const }
    const message = productEnquiryMessage(product, null, 'en', 'Please advise.')
    expect(message).toContain('Price available on request')
    expect(message).not.toContain('₹')
    expect(message).toContain('Local product reference')
    expect(safeExternalUrl('javascript:alert(1)')).toBeNull()
    expect(safeExternalUrl('https://example.com/directions')).toContain('https://example.com')
  })
})
