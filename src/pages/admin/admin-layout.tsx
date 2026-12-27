import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Boxes,
  ClipboardList,
  FileImage,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  Shield,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/features/auth/auth-context'
const links = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard },
  { label: 'Products', to: '/admin/products', icon: Package },
  { label: 'Categories', to: '/admin/categories', icon: Boxes },
  { label: 'Collections', to: '/admin/collections', icon: FolderKanban },
  { label: 'Homepage banners', to: '/admin/banners', icon: FileImage },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
  { label: 'Staff', to: '/admin/staff', icon: Users },
  { label: 'Audit activity', to: '/admin/audit', icon: ClipboardList },
  { label: 'Media (Phase 06)', to: '/admin/media', icon: Shield },
]
export function AdminLayout() {
  const { profile, signOut } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const logout = async () => {
    await signOut()
    navigate('/admin/login', { replace: true })
  }
  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-walnut/10 bg-walnut p-6 text-white transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between">
          <Link to="/admin" className="font-display text-3xl">
            Atelier House
          </Link>
          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close admin navigation"
          >
            <X />
          </button>
        </div>
        <p className="mt-2 text-[10px] uppercase tracking-[.17em] text-white/55">
          Management workspace
        </p>
        <nav className="mt-12 space-y-2" aria-label="Admin navigation">
          {links.map(({ label, to, icon: Icon }) => (
            <NavLink
              end={to === '/admin'}
              onClick={() => setOpen(false)}
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 text-sm ${isActive ? 'bg-white/15 text-white' : 'text-white/65 hover:bg-white/10 hover:text-white'}`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={logout}
          className="mt-auto flex items-center gap-3 pt-16 text-sm text-white/65 hover:text-white"
        >
          <LogOut size={17} /> Sign out
        </button>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-walnut/10 bg-ivory/95 px-5 py-4 backdrop-blur-sm lg:px-10">
          <button
            className="lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open admin navigation"
          >
            <Menu />
          </button>
          <div className="hidden items-center gap-5 text-xs uppercase tracking-[.16em] text-charcoal/50 lg:flex">
            <span>Management workspace / {profile?.role}</span>
            <Link to="/" className="text-walnut underline underline-offset-4">
              View storefront
            </Link>
          </div>
          <div className="text-right">
            <Link to="/admin/profile" className="text-sm text-walnut underline underline-offset-4">
              {profile?.display_name}
            </Link>
            <p className="text-[10px] uppercase tracking-[.14em] text-charcoal/45">
              {profile?.role}
            </p>
            <span className="admin-demo-pill mt-2">Offline demo</span>
          </div>
        </header>
        <main className="px-5 py-10 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
