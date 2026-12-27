import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export function SectionHeading({
  eyebrow,
  title,
  description,
  link,
}: {
  eyebrow: string
  title: string
  description?: string
  link?: { label: string; to: string }
}) {
  return (
    <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-bronze">{eyebrow}</p>
        <h2 className="mt-3 font-display text-4xl leading-none text-walnut md:text-5xl">{title}</h2>
        {description && (
          <p className="mt-4 max-w-md text-sm leading-6 text-charcoal/65">{description}</p>
        )}
      </div>
      {link && (
        <Link
          className="inline-flex items-center gap-2 text-sm text-walnut underline underline-offset-4"
          to={link.to}
        >
          {link.label}
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  )
}
