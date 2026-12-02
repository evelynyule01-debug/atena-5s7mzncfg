/* ATENA — login por papel: fundo azulão, faixa laranja, cartão claro, mascote */
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, BatteryCharging } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import pb from '@/lib/pocketbase/client'

const MASCOTE = 'https://varejaodasbateriasms.com.br/assets/images/landing/mascote-joinha.png'

export default function Login() {
  const { me, ready, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [ver, setVer] = useState(false)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  if (ready && me) return <Navigate to="/" replace />

  const entrarComVarejaoId = async () => {
    // fluxo sem popup (padrão "Entrar com Google" em página inteira):
    // guarda o verificador PKCE + state e navega; a volta acontece na
    // página /varejao-id/callback, que completa a sessão.
    try {
      setCarregando(true)
      const metodos = await pb.collection('users').listAuthMethods()
      const provedor = metodos.oauth2.providers.find((p) => p.name === 'oidc')
      if (!provedor?.authURL || !provedor.codeVerifier || !provedor.state) {
        throw new Error('provedor Varejão ID indisponível')
      }
      localStorage.setItem('vb_sso_verifier', provedor.codeVerifier)
      localStorage.setItem('vb_sso_state', provedor.state)
      window.location.href = provedor.authURL
    } catch {
      setCarregando(false)
      setErro('Não deu para começar o login Varejão ID. Tente de novo.')
    }
  }

  const entrar = async (e: React.FormEvent) => {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      await login(email.trim().toLowerCase(), senha)
      navigate('/')
    } catch {
      setErro('E-mail ou senha incorretos. Confira e tente de novo.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="brand-gradient flex min-h-screen flex-col">
      <div className="accent-bar h-2 w-full" />
      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm rounded-2xl bg-brand-offwhite p-8 shadow-2xl">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-brand-orange">
              <img src={MASCOTE} alt="Mascote do Varejão" className="h-20 w-20 object-contain" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-brand-navy">ATENA</h1>
            <p className="mt-1 text-sm font-medium text-brand-navy/60">
              A academia do Varejão das Baterias
            </p>
          </div>
          <form onSubmit={entrar} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-navy/70">
                Seu e-mail
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@varejaodasbateriasms.com.br"
                className="w-full rounded-lg border border-brand-navy/15 bg-white px-4 py-2.5 text-sm text-brand-navy outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-brand-navy/70">Senha</label>
              <div className="relative">
                <input
                  type={ver ? 'text' : 'password'}
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Sua senha"
                  className="w-full rounded-lg border border-brand-navy/15 bg-white px-4 py-2.5 pr-11 text-sm text-brand-navy outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30"
                />
                <button
                  type="button"
                  onClick={() => setVer(!ver)}
                  aria-label={ver ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-navy/40 hover:text-brand-navy"
                >
                  {ver ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {erro && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {erro}
              </p>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-navy px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-brand-navy2 disabled:opacity-60"
            >
              <BatteryCharging size={18} />
              {carregando ? 'Ligando o motor…' : 'Entrar'}
            </button>
          </form>
          <div className="mt-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-brand-navy/10" />
            <span className="text-[11px] font-semibold uppercase text-brand-navy/40">ou</span>
            <div className="h-px flex-1 bg-brand-navy/10" />
          </div>
          <button
            type="button"
            onClick={entrarComVarejaoId}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-brand-navy bg-white px-4 py-3 text-sm font-bold text-brand-navy shadow-sm transition hover:bg-brand-offwhite"
          >
            <img src={MASCOTE} alt="Varejão" className="h-5 w-5 object-contain" />
            Entrar com Varejão ID
          </button>
          <p className="mt-5 text-center text-sm text-brand-navy/70">
            Primeira vez?{' '}
            <Link to="/criar-conta" className="font-bold text-brand-orange hover:underline">
              Criar minha conta
            </Link>
          </p>{' '}
          <p className="mt-3 text-center text-[11px] leading-relaxed text-brand-navy/50">
            Esqueceu a senha? Fale com a gerência.
          </p>
        </div>
      </div>
    </div>
  )
}
