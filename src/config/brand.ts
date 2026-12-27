export interface BrandConfig {
  name: string
  mark: string
  tagline: string
  description: string
  contact: { email: string; phone: string; whatsapp: string; address: string; hours: string }
  social: { instagram: string; pinterest: string }
}

/** Illustrative demo configuration. Replace through a future site-settings adapter. */
export const brand: BrandConfig = {
  name: 'Atelier House',
  mark: 'AH',
  tagline: 'Furniture for considered living.',
  description: 'An illustrative furniture catalogue for exploring calm, tactile interiors.',
  contact: {
    email: 'hello@atelier-house.demo',
    phone: '',
    whatsapp: '',
    address: 'Business address to be configured',
    hours: 'Opening hours to be configured',
  },
  social: { instagram: '', pinterest: '' },
}
