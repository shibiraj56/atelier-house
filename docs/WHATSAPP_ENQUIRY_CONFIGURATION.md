# WhatsApp Enquiry Configuration

## Demo configuration

In offline demo mode, sign in through the clearly labelled demo admin and open **Public settings**. Configure:

- WhatsApp number in international format, preferably with `+` and country code.
- WhatsApp availability toggle.
- Default enquiry message.
- Telephone, email, address and opening hours.
- Directions and social/site URLs using `http` or `https` only.

The demo stores these settings in IndexedDB for this browser. Existing demo email configuration is retained and is visibly demo-only. No showroom phone, address or hours are invented.

## Behavior and safety

Numbers are normalized to digits and rejected outside the international 8–15 digit range. A missing or disabled number never produces a WhatsApp link. Customers can still edit and copy the prepared message. WhatsApp opens only after a click and transfers the message to the external WhatsApp application.

Local product messages omit localhost URLs and include the product slug as a local reference. Request-quote products never expose a hidden price.

Connected mode uses the existing Supabase `whatsapp_number` setting and does not silently fall back to demo mode. Demo-only fields are not sent to Supabase.
