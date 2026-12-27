import { Breadcrumbs } from '@/components/shared/breadcrumbs'
export function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-12 lg:px-8 lg:py-16">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy' }]} />
      <p className="eyebrow">Demo disclosure</p>
      <h1 className="mt-4 font-display text-6xl leading-none text-walnut">
        Privacy, plainly stated.
      </h1>
      <div className="prose-demo mt-10">
        <p>
          This is a local illustrative furniture catalogue. It does not require an account, connect
          to a Supabase project, transmit contact forms, store customer details or send WhatsApp
          messages.
        </p>
        <h2>What is included</h2>
        <p>
          Product and brand content is bundled as typed demo data. The contact form validates input
          in your browser and shows a local preview only.
        </p>
        <h2>What is not included</h2>
        <p>
          There is no analytics, advertising, payment processing, customer database, enquiry
          transport or live admin access in this phase. A production privacy notice must be written
          and reviewed before launch.
        </p>
      </div>
    </section>
  )
}
