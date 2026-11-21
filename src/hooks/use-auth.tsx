/* ATENA — autenticação por papel */
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import pb from '@/lib/pocketbase/client'

type Me = { id: string; email: string; name: string; role: string } | null

type AuthCtx = {
  me: Me
  ready: boolean
  login: (email: string, senha: string) => Promise<void>
  logout: () => void
}

const Ctx = createContext<AuthCtx>({
  me: null,
  ready: false,
  login: async () => {},
  logout: () => {},
})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [me, setMe] = useState<Me>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const restore = async () => {
      // Varejão ID: se voltou do login único com o authState na URL, salva a sessão
      try {
        const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
        const query = new URLSearchParams(window.location.search)
        const raw = query.get('authState') || hash.get('authState')
        if (raw) {
          let parsed: any = null
          try {
            parsed = JSON.parse(raw)
          } catch {
            try {
              parsed = JSON.parse(decodeURIComponent(raw))
            } catch {
              /* authState ilegível — segue fluxo normal */
            }
          }
          if (parsed && parsed.token) {
            pb.authStore.save(parsed.token, parsed.record || parsed)
            const clean = window.location.origin + window.location.pathname
            window.history.replaceState({}, '', clean)
          }
        }
      } catch {
        /* URL sem authState — fluxo normal */
      }

      if (pb.authStore.isValid) {
        try {
          await pb.collection('users').authRefresh()
          const r: any = pb.authStore.record
          setMe({ id: r.id, email: r.email, name: r.name || '', role: r.role || 'vendedor' })
        } catch {
          pb.authStore.clear()
        }
      }
      setReady(true)
    }
    restore()
  }, [])

  const login = async (email: string, senha: string) => {
    await pb.collection('users').authWithPassword(email, senha)
    const r: any = pb.authStore.record
    setMe({ id: r.id, email: r.email, name: r.name || '', role: r.role || 'vendedor' })
  }

  const logout = () => {
    pb.authStore.clear()
    setMe(null)
  }

  return <Ctx.Provider value={{ me, ready, login, logout }}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
