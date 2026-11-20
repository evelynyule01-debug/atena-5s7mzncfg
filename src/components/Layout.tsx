/* ATENA — layout: menu lateral navy, item ativo laranja, tela cheia, rodapé */
import { useEffect, useState } from 'react'
import { Outlet, NavLink, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { ROLE_LABEL, ROLE_EMOJI } from '@/lib/gamification'
import {
  Home,
  Map,
  Gamepad2,
  Trophy,
  Medal,
  Library,
  Award,
  LayoutDashboard,
  HelpCircle,
  User,
  LogOut,
  Menu,
  X,
  Maximize2,
  Minimize2,
} from 'lucide-react'

const FS_KEY = 'atena_fullscreen'

export default function Layout() {
  const { me, ready, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [fs, setFs] = useState(false)

  useEffect(() => {
    const h = () => setFs(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', h)
    setFs(localStorage.getItem(FS_KEY) === '1')
    return () => document.removeEventListener('fullscreenchange', h)
  }, [])

  if (!ready) return null
  if (!me) return <Navigate to="/login" replace />

  const toggleFs = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
        localStorage.setItem(FS_KEY, '0')
        setFs(false)
      } else {
        await document.documentElement.requestFullscreen()
        localStorage.setItem(FS_KEY, '1')
        setFs(true)
      }
    } catch {
      /* tela cheia pode ser bloqueada pelo navegador */
    }
  }

  const items = [
    { to: '/', label: 'Início', icon: Home },
    { to: '/trilha', label: 'Minha Trilha', icon: Map },
    { to: '/jogos', label: 'Jogos', icon: Gamepad2 },
    { to: '/ranking', label: 'Ranking', icon: Trophy },
    { to: '/medalhas', label: 'Medalhas', icon: Medal },
    { to: '/biblioteca', label: 'Biblioteca', icon: Library },
    { to: '/certificados', label: 'Certificados', icon: Award },
    ...(me.role === 'gerencia'
      ? [{ to: '/painel', label: 'Painel da Gerência', icon: LayoutDashboard }]
      : []),
    { to: '/como-usar', label: 'Como Usar', icon: HelpCircle },
    { to: '/conta', label: 'Minha Conta', icon: User },
  ]

  const nav = (
    <nav className="flex flex-col gap-1 px-3">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-brand-orange text-white shadow-md'
                : 'text-brand-offwhite/80 hover:bg-white/10 hover:text-white'
            }`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </nav>
  )

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar desktop */}
      <aside className="hidden w-64 shrink-0 flex-col brand-gradient md:flex">
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-orange text-xl font-black text-white ring-4 ring-brand-orange/30">
            A
          </div>
          <div>
            <p className="text-lg font-black leading-none text-white">ATENA</p>
            <p className="text-[11px] text-white/60">Treinamentos Varejão</p>
          </div>
        </div>
        <div className="accent-bar mx-5 mb-3 h-1 rounded-full" />
        <div className="flex-1 overflow-y-auto py-2">{nav}</div>
        <div className="border-t border-white/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm text-white/70">
            <span>{ROLE_EMOJI[me.role] || '👤'}</span>
            <span className="truncate">{me.name || ROLE_LABEL[me.role]}</span>
          </div>
          <button
            onClick={() => {
              logout()
              navigate('/login')
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
          >
            <LogOut size={16} /> Sair
          </button>
          <p className="mt-3 text-center text-[10px] text-white/40">
            © Varejão das Baterias — ATENA
          </p>
        </div>
      </aside>

      {/* Drawer mobile */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 flex h-full w-72 flex-col brand-gradient animate-slide-down">
            <div className="flex items-center justify-between px-5 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-lg font-black text-white">
                  A
                </div>
                <p className="text-lg font-black text-white">ATENA</p>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70">
                <X size={22} />
              </button>
            </div>
            <div className="accent-bar mx-5 mb-3 h-1 rounded-full" />
            <div className="flex-1 overflow-y-auto py-2">{nav}</div>
            <div className="border-t border-white/10 p-4">
              <button
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10"
              >
                <LogOut size={16} /> Sair
              </button>
              <p className="mt-3 text-center text-[10px] text-white/40">
                © Varejão das Baterias — ATENA
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Conteúdo */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card/90 px-4 py-3 backdrop-blur md:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} className="text-foreground md:hidden">
              <Menu size={24} />
            </button>
            <div>
              <p className="text-sm font-bold text-foreground">
                Olá, {me.name ? me.name.split(' ')[0] : 'colaborador'}!
              </p>
              <p className="text-xs text-muted-foreground">
                {ROLE_EMOJI[me.role]} {ROLE_LABEL[me.role] || me.role}
              </p>
            </div>
          </div>
          <button
            onClick={toggleFs}
            title="Tela cheia"
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
          >
            {fs ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            <span className="hidden sm:inline">{fs ? 'Sair da tela cheia' : 'Tela cheia'}</span>
          </button>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">
          <Outlet />
        </main>
        <footer className="border-t border-border px-4 py-3 text-center text-[11px] text-muted-foreground md:hidden">
          © Varejão das Baterias — ATENA
        </footer>
      </div>
    </div>
  )
}
