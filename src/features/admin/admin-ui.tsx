import type { ReactNode } from 'react'
export function AdminPage({
  eyebrow,
  title,
  description,
  actions,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  actions?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col justify-between gap-5 border-b border-walnut/10 pb-8 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 font-display text-5xl text-walnut md:text-6xl">{title}</h1>
          {description && (
            <p className="mt-4 max-w-2xl text-sm leading-6 text-charcoal/65">{description}</p>
          )}
        </div>
        {actions}
      </div>
      <div className="mt-8">{children}</div>
    </div>
  )
}
export function AdminError({ message, retry }: { message: string; retry?: () => void }) {
  return (
    <div className="border border-red-900/20 bg-red-50 p-6 text-sm text-red-950" role="alert">
      <p>{message}</p>
      {retry && (
        <button className="mt-4 underline" onClick={retry}>
          Try again
        </button>
      )}
    </div>
  )
}
export function AdminLoading() {
  return (
    <div className="border border-walnut/10 bg-white p-8 text-sm text-charcoal/60">
      Loading securely…
    </div>
  )
}
export function AdminEmpty({ children }: { children: ReactNode }) {
  return (
    <div className="border border-dashed border-walnut/20 bg-white p-10 text-center text-sm text-charcoal/60">
      {children}
    </div>
  )
}
